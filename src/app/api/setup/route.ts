import { NextResponse } from 'next/server'
import { exec } from 'node:child_process'
import { promisify } from 'node:util'
import { db } from '@/lib/db'

const execAsync = promisify(exec)

/**
 * GET /api/setup — creates the database tables and seeds initial content.
 *
 * This is the primary way to set up the database after deploying to Vercel.
 * The build does NOT touch the database (to avoid P1001 connection errors),
 * so you visit this URL once after your first deploy.
 *
 * Works with the Supabase POOLER connection (port 6543) — no direct connection
 * (port 5432) needed, since the postgres schema no longer uses `directUrl`.
 *
 * Response is JSON with per-step status:
 *   { success: boolean, steps: [...], counts: {...} }
 */
export async function GET() {
  const steps: { step: string; ok: boolean; message: string }[] = []

  // 1. prisma db push — creates all tables using the POOLER connection
  try {
    const isPostgres = (process.env.DATABASE_URL || '').startsWith('postgres')
    const schemaFlag = isPostgres ? ' --schema=prisma/schema.postgres.prisma' : ''
    const { stdout, stderr } = await execAsync(`npx prisma db push${schemaFlag}`, {
      cwd: process.cwd(),
      timeout: 120_000,
    })
    steps.push({
      step: 'prisma db push',
      ok: true,
      message: (stdout || stderr || '').slice(-400),
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'unknown error'
    steps.push({
      step: 'prisma db push',
      ok: false,
      message: msg.slice(-400),
    })
    // If db push fails, no point trying to seed
    return NextResponse.json(
      {
        success: false,
        steps,
        hint: 'Could not connect to the database. Check that DATABASE_URL is set correctly in Vercel → Settings → Environment Variables, and that your Supabase project is not paused.',
      },
      { status: 500 }
    )
  }

  // 2. Seed — fills the tables with starter content
  try {
    const { stdout, stderr } = await execAsync('npx tsx prisma/seed.ts', {
      cwd: process.cwd(),
      timeout: 120_000,
    })
    steps.push({
      step: 'prisma db seed',
      ok: true,
      message: (stdout || stderr || '').slice(-400),
    })
  } catch (err) {
    steps.push({
      step: 'prisma db seed',
      ok: false,
      message: err instanceof Error ? err.message.slice(-400) : 'unknown error',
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
        ? 'Database is ready! Refresh your site to see the content.'
        : 'Some steps failed. Check the messages above.',
    },
    { status: allOk ? 200 : 500 }
  )
}
