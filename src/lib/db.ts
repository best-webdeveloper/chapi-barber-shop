import { PrismaClient } from '@prisma/client'

/**
 * Ensures the DATABASE_URL includes the Supabase pooler parameters needed to
 * avoid "prepared statement already exists" errors (PgBouncer compatibility).
 *
 * If the URL is a Supabase pooler connection (port 6543) and doesn't already
 * include `pgbouncer=true`, we append `?pgbouncer=true&prepare_threshold=0`.
 * This is safe — these params are ignored for non-pooler connections.
 */
function getDatasourceUrl(): string | undefined {
  let url = process.env.DATABASE_URL
  if (!url) return undefined

  // Only modify postgres pooler URLs that don't already have pgbouncer=true
  if (url.includes(':6543') && !url.includes('pgbouncer=')) {
    const separator = url.includes('?') ? '&' : '?'
    url = `${url}${separator}pgbouncer=true&prepare_threshold=0`
  }

  return url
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
