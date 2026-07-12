import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  const deleted = await db.booking.deleteMany({})
  console.log(`✓ Cleaned up ${deleted.count} test bookings`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await db.$disconnect() })
