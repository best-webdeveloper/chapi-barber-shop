/**
 * Standalone seed script — run via `bun run prisma/seed.ts` or `npx tsx prisma/seed.ts`.
 *
 * The actual seed data + logic lives in src/lib/seed.ts (so it's importable
 * by API routes via the @/ alias). This file is a thin wrapper that creates a
 * PrismaClient and calls runSeed.
 */
import { PrismaClient } from '@prisma/client'
import { runSeed } from '../src/lib/seed'

const db = new PrismaClient()

runSeed(db)
  .catch((e) => {
    console.error('Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
