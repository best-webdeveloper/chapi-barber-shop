import { PrismaClient } from '@prisma/client'

/**
 * Normalizes DATABASE_URL so it works reliably with pooled serverless Postgres
 * connections (Neon, Supabase) used on Vercel.
 *
 * Why we need this:
 *   - Neon and Supabase put serverless functions behind a PgBouncer pooler.
 *   - PgBouncer runs in "transaction" mode, which breaks Prisma's prepared
 *     statements (the classic "prepared statement already exists" / `P2034`
 *     errors). Appending `pgbouncer=true` plus `connect_timeout=15` tells the
 *     Prisma postgres engine to use a prepared-statement-safe mode.
 *   - Neon REQUIRES SSL (`sslmode=require`). The Neon dashboard already
 *     includes it, but we enforce it as a safety net so a stripped URL still
 *     works.
 *   - For SQLite (`file:` URLs) and direct (non-pooled) postgres URLs we leave
 *     the string untouched.
 *
 * Detection:
 *   - Neon pooler  → hostname contains "-pooler" AND "neon.tech"
 *   - Supabase pooler → port is 6543 (db.REF.supabase.co:6543)
 *   - anything else (file:, direct 5432, etc.) → passthrough
 */
function getDatasourceUrl(): string | undefined {
  let url = process.env.DATABASE_URL
  if (!url) return undefined

  // SQLite / non-postgres URLs: leave untouched.
  if (!url.startsWith('postgres')) return url

  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    // Not a valid URL — return as-is and let Prisma surface the error.
    return url
  }

  const host = parsed.hostname.toLowerCase()
  const isNeon = host.includes('neon.tech')
  const isNeonPooler = isNeon && host.includes('-pooler')
  const isSupabasePooler = parsed.port === '6543'
  const isPooler = isNeonPooler || isSupabasePooler

  if (isPooler) {
    // Avoid "prepared statement already exists" under transaction-mode pooling.
    if (!parsed.searchParams.has('pgbouncer')) {
      parsed.searchParams.set('pgbouncer', 'true')
    }
    if (!parsed.searchParams.has('connect_timeout')) {
      parsed.searchParams.set('connect_timeout', '15')
    }
  }

  if (isNeon) {
    // Neon requires SSL. Don't override an explicit sslmode the user set.
    if (!parsed.searchParams.has('sslmode')) {
      parsed.searchParams.set('sslmode', 'require')
    }
  }

  return parsed.toString()
}

const datasourceUrl = getDatasourceUrl()

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Bust the cached client if it doesn't have the expected models (e.g. after a schema change).
// This makes dev-mode resilient to `prisma db:push` + `prisma generate` without a full restart.
if (
  globalForPrisma.prisma &&
  (!(globalForPrisma.prisma as unknown as { fAQ?: unknown }).fAQ ||
   !(globalForPrisma.prisma as unknown as { booking?: unknown }).booking ||
   !(globalForPrisma.prisma as unknown as { barber?: unknown }).barber ||
   !(globalForPrisma.prisma as unknown as { offer?: unknown }).offer ||
   !(globalForPrisma.prisma as unknown as { reviewSubmission?: unknown }).reviewSubmission ||
   !(globalForPrisma.prisma as unknown as { transformation?: unknown }).transformation ||
   !(globalForPrisma.prisma as unknown as { achievement?: unknown }).achievement)
) {
  try {
    void globalForPrisma.prisma.$disconnect()
  } catch {
    // ignore
  }
  globalForPrisma.prisma = undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'production' ? ['error', 'warn'] : ['query'],
    ...(datasourceUrl ? { datasources: { db: { url: datasourceUrl } } } : {}),
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
