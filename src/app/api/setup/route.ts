import { NextResponse } from 'next/server'
import { exec } from 'node:child_process'
import { promisify } from 'node:util'
import { db } from '@/lib/db'

const execAsync = promisify(exec)

// Browser-based fallback to push the Prisma schema + seed the database.
// Useful if the Vercel build's seed step was skipped.
// GET /api/setup  → runs `prisma db push` then `prisma db seed`, returns JSON status.
export async function GET() {
  const steps: { step: string; ok: boolean; message: string }[] = []

  // 1. prisma db push (use postgres schema if DATABASE_URL is a postgres URL, else default)
  try {
    const isPostgres = (process.env.DATABASE_URL || '').startsWith('postgres')
    const schemaFlag = isPostgres ? ' --schema=prisma/schema.postgres.prisma' : ''
    const { stdout, stderr } = await execAsync(`npx prisma db push${schemaFlag}`, {
      cwd: process.cwd(),
      timeout: 90_000,
    })
    steps.push({
      step: 'prisma db push',
      ok: true,
      message: (stdout || stderr || '').slice(-400),
    })
  } catch (err) {
    steps.push({
      step: 'prisma db push',
      ok: false,
      message: err instanceof Error ? err.message.slice(-400) : 'unknown error',
    })
  }

  // 2. prisma db seed (runs `tsx prisma/seed.ts` per package.json prisma.seed)
  try {
    const { stdout, stderr } = await execAsync('npx tsx prisma/seed.ts', {
      cwd: process.cwd(),
      timeout: 90_000,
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
    { success: allOk, steps, counts },
    { status: allOk ? 200 : 500 }
  )
}
