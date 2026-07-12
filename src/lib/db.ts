import { PrismaClient } from '@prisma/client'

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
    log: process.env.NODE_ENV === 'production' ? ['error'] : ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
