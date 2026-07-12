import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

const barbers = [
  {
    name: 'Chapi',
    role: 'Master Barber & Founder',
    bio: 'The heart and hands behind Chapi Barber Shop. With years of mastery and an eye for precision, every cut is a signature.',
    image: '/owner/chapi-owner.webp',
    specialties: 'Classic Cuts · Fades · Beard Design',
    experience: '10+ years',
    instagram: 'https://www.instagram.com/chapi_lv',
    featured: true,
    order: 1,
  },
  {
    name: 'Dawit',
    role: 'Senior Barber',
    bio: 'A fade specialist who turns clippers into a paintbrush. Known for razor-sharp lineups and creative designs.',
    image: '/gallery/work-06.png',
    specialties: 'Skin Fades · Lineups · Designs',
    experience: '6 years',
    featured: false,
    order: 2,
  },
  {
    name: 'Yonas',
    role: 'Style Barber',
    bio: 'The go-to for modern, textured cuts. Brings fresh energy and the latest trends to every chair.',
    image: '/gallery/work-12.png',
    specialties: 'Modern Cuts · Textured Tops · Styling',
    experience: '5 years',
    featured: false,
    order: 3,
  },
  {
    name: 'Selam',
    role: 'Kids Specialist',
    bio: 'Patient, playful, and precise. Makes every child\'s haircut a fun and happy experience.',
    image: '/gallery/work-04.png',
    specialties: 'Kids Cuts · Gentle Grooming',
    experience: '4 years',
    featured: false,
    order: 4,
  },
]

const offers = [
  {
    title: 'First Visit Special',
    description: 'New to Chapi? Get 10% off your first cut — VIP, normal, or child section.',
    badge: '10% OFF',
    icon: 'gift',
    active: true,
    order: 1,
  },
  {
    title: 'Father & Son Combo',
    description: 'Bring your kid and both of you get a fresh look for a special combo price.',
    badge: 'COMBO DEAL',
    icon: 'users',
    active: true,
    order: 2,
  },
  {
    title: 'VIP Loyalty Card',
    description: 'Every 5th VIP visit is on us. Because loyalty deserves to be rewarded.',
    badge: 'LOYALTY',
    icon: 'crown',
    active: true,
    order: 3,
  },
]

const settings = [
  { key: 'teamTitle', value: 'Meet the Team' },
  { key: 'teamSubtitle', value: 'The skilled hands behind every great cut' },
  { key: 'offersTitle', value: 'Special Offers' },
  { key: 'offersSubtitle', value: 'Exclusive deals to make your visit even better' },
]

async function main() {
  console.log('Seeding barbers, offers, and settings...')

  // Barbers
  await db.barber.deleteMany({})
  await db.barber.createMany({ data: barbers })
  console.log(`✓ Seeded ${barbers.length} barbers`)

  // Offers
  await db.offer.deleteMany({})
  await db.offer.createMany({ data: offers })
  console.log(`✓ Seeded ${offers.length} offers`)

  // Settings
  for (const s of settings) {
    await db.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    })
  }
  console.log(`✓ Seeded ${settings.length} settings`)

  console.log('✅ Done!')
}

main()
  .catch((e) => {
    console.error('Failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
