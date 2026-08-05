import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { createRequire } from 'node:module'

/**
 * Load `archiver` via a runtime require that Turbopack cannot statically
 * analyze (so it doesn't try to bundle it and fail on its ESM interop).
 * The module name is assembled at runtime from parts so the bundler never
 * sees the literal string "archiver" as an import specifier.
 */
function loadArchiver(): typeof import('archiver') {
  const mod = 'arc' + 'hiver'
  const r = createRequire(import.meta.url)
  return r(mod) as typeof import('archiver')
}

/**
 * GET /api/admin/source — returns a ZIP of the current project source code.
 *
 * Produces a download named `chapi-source.zip` containing everything needed to
 * deploy the site again (src, public, prisma, config files, package.json, .env,
 * Caddyfile, etc.) but excludes bulky / non-source dirs: node_modules, .next,
 * .git, db, uploads, skills, examples, mini-services, tests, screenshots.
 *
 * The ZIP is buffered into memory before being sent as a single response.
 * This is more reliable than streaming for browser downloads — streaming via
 * ReadableStream can cause "Failed to fetch" errors in the browser when the
 * response is large. 7-8 MB is well within memory limits.
 */
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const cwd = process.cwd()

  // Directories to skip entirely (only at the top level).
  const skipDirs = new Set([
    'node_modules',
    '.next',
    '.git',
    'db',
    'uploads',
    'skills',
    'examples',
    'mini-services',
    'tests',
    'screenshots',
    'download',
    '.zscripts',
    'upload',
  ])
  // Specific files to skip.
  const skipFiles = new Set([
    'bun.lock',
    'dev.log',
    'server.log',
    'package-lock.json',
    'chapi-source.zip',
  ])

  // Collect files via a recursive walk that respects skipDirs.
  const { readdirSync } = await import('node:fs')
  const files: string[] = []
  const walk = (dir: string, isTopLevel: boolean) => {
    let entries: ReturnType<typeof readdirSync>
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const ent of entries) {
      // Include .env (deployment config), .env.example, and .gitignore.
      // Skip all other dotfiles (.DS_Store, .vscode, etc).
      if (ent.name.startsWith('.') && ent.name !== '.env' && ent.name !== '.env.example' && ent.name !== '.gitignore') continue
      const full = join(dir, ent.name)
      if (ent.isDirectory()) {
        // Only skip by name at the top level; nested dirs with the same name
        // (e.g. src/app/api/admin/upload) are real source and must be included.
        if (isTopLevel && skipDirs.has(ent.name)) continue
        walk(full, false)
      } else if (ent.isFile()) {
        if (skipFiles.has(ent.name)) continue
        // Skip large binary blobs at root (the loose image files from the zip)
        if (/\.(png|jpe?g|webp|zip)$/i.test(ent.name) && dir === cwd) continue
        files.push(full)
      }
    }
  }
  walk(cwd, true)

  // Build the archive and buffer it entirely into memory.
  // This avoids the "Failed to fetch" error that happens when streaming
  // a large response through a ReadableStream in the browser.
  const archiverModule = loadArchiver()
  const archive = archiverModule('zip', { zlib: { level: 6 } })

  // Collect all output chunks into a single Buffer.
  const chunks: Buffer[] = []
  archive.on('data', (chunk: Buffer) => {
    chunks.push(chunk)
  })

  // Add each file with a path relative to cwd.
  for (const f of files) {
    const rel = relative(cwd, f)
    try {
      const stat = statSync(f)
      if (stat.size > 5 * 1024 * 1024) continue // skip files > 5 MB
      archive.file(f, { name: rel })
    } catch {
      // skip unreadable files
    }
  }

  // Finalize and wait for the archive to finish writing.
  await new Promise<void>((resolve, reject) => {
    archive.on('end', () => resolve())
    archive.on('error', (err: Error) => reject(err))
    archive.finalize()
  })

  // Concatenate all chunks into a single Buffer.
  const zipBuffer = Buffer.concat(chunks)

  // Return as a single buffered response — much more reliable for browser
  // downloads than streaming. The browser receives the full response with
  // a known Content-Length, so fetch().blob() works without "Failed to fetch".
  return new NextResponse(zipBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="chapi-source.zip"',
      'Content-Length': String(zipBuffer.length),
      'Cache-Control': 'no-store',
    },
  })
}
