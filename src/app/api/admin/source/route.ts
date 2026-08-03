import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { Readable } from 'node:stream'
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
 * GET /api/admin/source — streams a ZIP of the current project source code.
 *
 * Produces a download named `chapi-source.zip` containing everything needed to
 * deploy the site again (src, public, prisma, config files, package.json, etc.)
 * but excludes bulky / non-source dirs: node_modules, .next, .git, db, uploads,
 * skills, examples, mini-services, tests, screenshots.
 *
 * This replaces the old static `/public/chapi-source.zip` so the downloaded
 * archive always reflects the latest running code (including admin edits made
 * to background themes, crew, etc.).
 */
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const cwd = process.cwd()

  // Directories to skip entirely.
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

  const archive = loadArchiver()('zip', { zlib: { level: 6 } })

  // Collect files via a recursive walk that respects skipDirs.
  // NOTE: skipDirs only applies to TOP-LEVEL directories (direct children of
  // cwd). This is important because a name like "upload" exists both at the
  // project root (the uploaded zip folder — skip) AND nested inside
  // src/app/api/admin/upload/ (the image-upload API route — MUST include).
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
      if (ent.name.startsWith('.') && ent.name !== '.env.example' && ent.name !== '.gitignore') continue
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

  // Finalize the archive — returns a Node stream we pipe into the Response.
  archive.finalize()

  // Convert the archiver stream into a Web ReadableStream for Next.js.
  const nodeStream = archive as unknown as Readable
  const webStream = new ReadableStream({
    start(controller) {
      nodeStream.on('data', (chunk: Buffer) => {
        controller.enqueue(new Uint8Array(chunk))
      })
      nodeStream.on('end', () => controller.close())
      nodeStream.on('error', (err: Error) => controller.error(err))
    },
  })

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="chapi-source.zip"',
      'Cache-Control': 'no-store',
    },
  })
}
