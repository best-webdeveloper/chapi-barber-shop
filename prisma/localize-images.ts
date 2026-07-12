import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

const celebrityLocalPaths: Record<string, string> = {
  'Neway Debebe': '/celebrities/neway-debebe.webp',
  'Adonay Berhane': '/celebrities/adonay-berhane.jpg',
  'Adane Arega': '/celebrities/adane-arega.jpg',
  'Fanta Sintayehu': '/celebrities/fanta-sintayehu.webp',
  'Thomas Hailu': '/celebrities/thomas-hailu.jpg',
}

const ownerLocal = {
  image: '/owner/chapi-owner.webp',
}

const settingUpdates: Record<string, string> = {
  mainLogo: '/logos/main-logo.png',
  secondLogo: '/logos/second-logo.png',
}

async function main() {
  console.log('Updating image URLs to local paths...')

  // Celebrities
  const celebs = await db.celebrity.findMany()
  for (const c of celebs) {
    const local = celebrityLocalPaths[c.name]
    if (local) {
      await db.celebrity.update({ where: { id: c.id }, data: { image: local } })
      console.log(`✓ Celebrity: ${c.name} -> ${local}`)
    }
  }

  // Owner
  const owner = await db.owner.findFirst()
  if (owner) {
    await db.owner.update({ where: { id: owner.id }, data: { image: ownerLocal.image } })
    console.log(`✓ Owner image -> ${ownerLocal.image}`)
  }

  // Settings (logos)
  for (const [key, value] of Object.entries(settingUpdates)) {
    await db.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    })
    console.log(`✓ Setting: ${key} -> ${value}`)
  }

  console.log('✅ All image URLs updated to local paths!')
}

main()
  .catch((e) => {
    console.error('Failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
