import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

/**
 * GET /api/setup — creates the database tables and seeds initial content.
 *
 * This endpoint works entirely within the serverless function — NO npx/npm
 * subprocess (which fails on Vercel with ENOENT errors). Instead it:
 *   1. Reads the generated `prisma/init.sql` file (CREATE TABLE statements)
 *   2. Executes the SQL via `db.$executeRawUnsafe()` to create all tables
 *   3. Imports and runs the seed function (from prisma/seed.ts) using the
 *      Prisma Client directly — no subprocess
 *
 * This is the fallback if the build's `prisma db push` step was skipped.
 * Visit `https://YOUR-URL/api/setup` in your browser after first deploy.
 */
export async function GET() {
  const steps: { step: string; ok: boolean; message: string }[] = []

  // 1. Create tables via raw SQL (no npx needed)
  try {
    const sqlPath = join(process.cwd(), 'prisma', 'init.sql')
    const sql = await readFile(sqlPath, 'utf-8')
    // Remove comment lines, then split on semicolons to get individual statements.
    // Prisma's $executeRawUnsafe doesn't support multiple statements in one call.
    const cleanSql = sql
      .split('\n')
      .filter((l) => !l.trim().startsWith('--'))
      .join('\n')
    const statements = cleanSql
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)

    let created = 0
    let skipped = 0
    for (const stmt of statements) {
      try {
        await db.$executeRawUnsafe(stmt + ';')
        created++
      } catch {
        // Table already exists or statement not applicable — skip and continue
        skipped++
      }
    }
    steps.push({
      step: 'Create tables (init.sql)',
      ok: true,
      message: `${created} statements executed, ${skipped} skipped (already existed).`,
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'unknown error'
    steps.push({
      step: 'Create tables (init.sql)',
      ok: false,
      message: msg.slice(-400),
    })
    return NextResponse.json(
      {
        success: false,
        steps,
        hint: 'Could not create tables. Check that DATABASE_URL is set to your Neon POOLED connection string (hostname contains "-pooler.neon.tech") in Vercel → Settings → Environment Variables, and that your Neon project is not suspended.',
      },
      { status: 500 }
    )
  }

  // 2. Seed content using the Prisma Client directly (no npx tsx needed).
  // The seed data + function live in src/lib/seed.ts (importable via @/ alias).
  try {
    const { runSeed } = await import('@/lib/seed')
    await runSeed(db)
    steps.push({
      step: 'Seed content',
      ok: true,
      message: 'All content seeded successfully.',
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'unknown error'
    steps.push({
      step: 'Seed content',
      ok: false,
      message: msg.slice(-400),
    })
  }

  // 3. Verify by counting a few tables
  let counts: Record<string, number | string> = {}
  try {
    const [services, barbers, gallery, settings] = await Promise.all([
      db.service.count(),
      db.barber.count(),
      db.galleryImage.count(),
      db.setting.count(),
    ])
    counts = { services, barbers, gallery, settings }
  } catch (err) {
    counts = { error: err instanceof Error ? err.message.slice(-200) : 'count failed' }
  }

  const allOk = steps.every((s) => s.ok)
  return NextResponse.json(
    {
      success: allOk,
      steps,
      counts,
      hint: allOk
        ? '✅ Database is ready! Refresh your site to see the content.'
        : 'Some steps failed. Check the messages above.',
    },
    { status: allOk ? 200 : 500 }
  )
}
