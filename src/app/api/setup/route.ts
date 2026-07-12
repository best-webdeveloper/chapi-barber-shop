import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { db } from '@/lib/db'

/**
 * GET /api/setup
 *
 * One-click database seeder. Visit this URL in your browser ONCE
 * after deploying to Vercel to fill the database with all content
 * (gallery, services, barbers, FAQs, etc.).
 *
 * Requires admin authentication (cookie).
 * Only seeds if the database is empty — safe to call multiple times.
 */
export async function GET() {
  // Check admin auth
  if (!(await isAdmin())) {
    return NextResponse.json(
      {
        error: 'Unauthorized',
        message: 'Open the admin panel first (Ctrl+Shift+A or footer dot x5), login, then visit /api/setup',
      },
      { status: 401 }
    )
  }

  try {
    // Check if already seeded
    const existingSettings = await db.setting.count()

    if (existingSettings > 0) {
      return NextResponse.json({
        status: 'already-seeded',
        message: `Database already has ${existingSettings} settings. No action needed.`,
        settingsCount: existingSettings,
      })
    }

    // Run the seed by importing and executing it
    // We use dynamic import to avoid loading Prisma seed at build time
    const { execSync } = await import('child_process')

    try {
      execSync('npx prisma db seed', {
        cwd: process.cwd(),
        stdio: 'pipe',
        timeout: 60000,
        env: {
          ...process.env,
          DATABASE_URL: process.env.DATABASE_URL,
        },
      })
    } catch (seedError) {
      // If execSync fails (common on Vercel serverless), seed manually
      await seedManually()
    }

    const finalCount = await db.setting.count()

    return NextResponse.json({
      status: 'success',
      message: `Database seeded successfully! ${finalCount} settings created.`,
      settingsCount: finalCount,
    })
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    console.error('[setup] Error:', msg)
    return NextResponse.json(
      { status: 'error', error: msg },
      { status: 500 }
    )
  }
}

/**
 * Manual seeding fallback (for serverless environments where execSync doesn't work).
 */
async function seedManually() {
  const settings = [
    { key: 'siteName', value: 'CHAPI BARBER SHOP' },
    { key: 'tagline', value: 'Where Every Cut Tells a Story' },
    { key: 'heroTitle', value: 'CHAPI BARBER SHOP' },
    { key: 'heroSubtitle', value: 'Premium cuts. Iconic style. Always fun, always happy.' },
    { key: 'heroDescription', value: "Hawassa's most loved barbershop — where craftsmanship meets character. From sharp fades to celebrity-grade grooming, every visit is an experience." },
    { key: 'heroBadge', value: "Hawassa's #1 Premium Barbershop" },
    { key: 'aboutTitle', value: 'Meet Chapi' },
    { key: 'aboutSubtitle', value: 'The Hands Behind the Craft' },
    { key: 'galleryTitle', value: 'Our Work' },
    { key: 'gallerySubtitle', value: 'A gallery of cuts, crafted with precision and pride' },
    { key: 'celebritiesTitle', value: 'Trusted by Icons' },
    { key: 'celebritiesSubtitle', value: 'Some of the celebrated faces who chose Chapi' },
    { key: 'videosTitle', value: 'In Motion' },
    { key: 'videosSubtitle', value: 'Catch the energy and the craft on TikTok' },
    { key: 'servicesTitle', value: 'Our Sections & Pricing' },
    { key: 'servicesSubtitle', value: 'Three distinct experiences, one standard of excellence' },
    { key: 'amenitiesTitle', value: 'More Than a Haircut' },
    { key: 'amenitiesSubtitle', value: 'An experience designed around you' },
    { key: 'contactTitle', value: 'Visit Us' },
    { key: 'contactSubtitle', value: 'Find your next great cut' },
    { key: 'phone', value: '0954763871' },
    { key: 'address', value: 'Hawassa, on the road that leads from Gabriel to Marsil, on the 1st floor of the building where Robe Gym is located' },
    { key: 'addressShort', value: 'Hawassa, Gabriel to Marsil Road' },
    { key: 'priceRange', value: '200 - 600 Birr' },
    { key: 'mainLogo', value: '/logos/main-logo.png' },
    { key: 'secondLogo', value: '/logos/second-logo.png' },
    { key: 'adminPassword', value: 'chapi2024' },
    { key: 'footerText', value: 'CHAPI BARBER SHOP — Crafted in Hawassa. Always fun, always happy.' },
    { key: 'statsClients', value: '12K+' },
    { key: 'statsClientsLabel', value: 'Happy Clients' },
    { key: 'statsYears', value: '8' },
    { key: 'statsYearsLabel', value: 'Years of Craft' },
    { key: 'statsCelebs', value: '50+' },
    { key: 'statsCelebsLabel', value: 'Celebrity Clients' },
    { key: 'statsRating', value: '4.9' },
    { key: 'statsRatingLabel', value: 'Average Rating' },
    { key: 'ctaTitle', value: 'Ready for Your Best Cut Yet?' },
    { key: 'ctaSubtitle', value: 'Book your chair today and experience the Chapi difference' },
    { key: 'faqTitle', value: 'Frequently Asked Questions' },
    { key: 'faqSubtitle', value: 'Everything you need to know before your visit' },
  ]

  for (const s of settings) {
    await db.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    })
  }

  // Owner
  await db.owner.deleteMany({})
  await db.owner.create({
    data: {
      name: 'Chapi',
      title: 'Master Barber & Founder',
      bio: "Chapi turned a passion for precision into Hawassa's most iconic barbershop. With an eye for detail and a heart for people, every cut is a signature — and every client leaves feeling like the best version of themselves. Always fun, always happy.",
      image: '/owner/chapi-owner.webp',
      tiktok: 'https://vm.tiktok.com/ZS9MyXvTTtSyx-IvY4k/',
      instagram: 'https://www.instagram.com/chapi_lv?igsh=MWJ1NHV6aHhxeThhZw==',
      phone: '0954763871',
    },
  })

  // Gallery
  const galleryImages = Array.from({ length: 20 }, (_, i) => ({
    url: `/gallery/work-${String(i + 1).padStart(2, '0')}.png`,
    caption: `Work ${i + 1}`,
    order: i + 1,
    featured: i < 3,
  }))
  await db.galleryImage.deleteMany({})
  await db.galleryImage.createMany({ data: galleryImages })

  // Celebrities
  const celebrities = [
    { name: 'Neway Debebe', role: 'Celebrity Client', image: '/celebrities/neway-debebe.webp', order: 1 },
    { name: 'Adonay Berhane', role: 'Celebrity Client', image: '/celebrities/adonay-berhane.jpg', order: 2 },
    { name: 'Adane Arega', role: 'Celebrity Client', image: '/celebrities/adane-arega.jpg', order: 3 },
    { name: 'Fanta Sintayehu', role: 'Celebrity Client', image: '/celebrities/fanta-sintayehu.webp', order: 4 },
    { name: 'Thomas Hailu', role: 'Celebrity Client', image: '/celebrities/thomas-hailu.jpg', order: 5 },
  ]
  await db.celebrity.deleteMany({})
  await db.celebrity.createMany({ data: celebrities })

  // Videos
  const videos = [
    { url: 'https://vm.tiktok.com/ZSCwwfsuE/', platform: 'tiktok', caption: 'Behind the chair', order: 1 },
    { url: 'https://vm.tiktok.com/ZSCwwURRc/', platform: 'tiktok', caption: 'Fresh transformation', order: 2 },
    { url: 'https://vm.tiktok.com/ZSCwwUcSe/', platform: 'tiktok', caption: 'Signature work', order: 3 },
    { url: 'https://vm.tiktok.com/ZSCwweUsx/', platform: 'tiktok', caption: 'In the moment', order: 4 },
    { url: 'https://vm.tiktok.com/ZSCwwMgKf/', platform: 'tiktok', caption: 'The craft', order: 5 },
  ]
  await db.video.deleteMany({})
  await db.video.createMany({ data: videos })

  // Services
  const services = [
    { name: 'VIP Section', description: 'Premium private grooming experience with dedicated service, luxury seating, and personalized attention for an elevated barber experience.', priceFrom: 400, priceTo: 600, icon: 'crown', featured: true, order: 1 },
    { name: 'Normal Section', description: 'Expert haircuts and grooming in our main section. Quality craftsmanship at an honest price, every single visit.', priceFrom: 200, priceTo: 400, icon: 'scissors', featured: false, order: 2 },
    { name: 'Baby & Child Section', description: 'A gentle, fun, and welcoming space designed especially for kids. Patient barbers and a playful atmosphere for the little ones.', priceFrom: 200, priceTo: 350, icon: 'baby', featured: false, order: 3 },
  ]
  await db.service.deleteMany({})
  await db.service.createMany({ data: services })

  // Amenities
  const amenities = [
    { title: 'Pool Tables', description: 'Play a game of pool while you wait for your turn in the chair. Always fun, always relaxed.', icon: 'pool', order: 1 },
    { title: 'Games & Entertainment', description: 'Enjoy a variety of games and entertainment that keep the energy light and the vibe happy.', icon: 'gamepad', order: 2 },
    { title: 'Always Fun, Always Happy', description: 'More than a barbershop — a place where good company and great cuts come together.', icon: 'smile', order: 3 },
    { title: 'Premium Comfort', description: 'Comfortable seating, great music, and a welcoming atmosphere from the moment you walk in.', icon: 'armchair', order: 4 },
  ]
  await db.amenity.deleteMany({})
  await db.amenity.createMany({ data: amenities })

  // Testimonials
  const testimonials = [
    { name: 'Yonas T.', role: 'Regular Client', content: 'Best barber in Hawassa, hands down. Chapi and the team treat you like family. The VIP section is worth every birr.', rating: 5, order: 1 },
    { name: 'Dawit M.', role: 'VIP Member', content: 'The attention to detail is unreal. Plus the pool tables make the wait feel like hanging out with friends.', rating: 5, order: 2 },
    { name: 'Selam A.', role: 'Mom of two', content: 'My kids actually look forward to haircuts now. The child section is so welcoming and the barbers are so patient.', rating: 5, order: 3 },
  ]
  await db.testimonial.deleteMany({})
  await db.testimonial.createMany({ data: testimonials })

  // Opening hours
  const openingHours = [
    { day: 'Monday', open: '09:00', close: '20:00', closed: false, order: 1 },
    { day: 'Tuesday', open: '09:00', close: '20:00', closed: false, order: 2 },
    { day: 'Wednesday', open: '09:00', close: '20:00', closed: false, order: 3 },
    { day: 'Thursday', open: '09:00', close: '20:00', closed: false, order: 4 },
    { day: 'Friday', open: '09:00', close: '21:00', closed: false, order: 5 },
    { day: 'Saturday', open: '09:00', close: '21:00', closed: false, order: 6 },
    { day: 'Sunday', open: '10:00', close: '18:00', closed: false, order: 7 },
  ]
  await db.openingHour.deleteMany({})
  await db.openingHour.createMany({ data: openingHours })

  // FAQs
  const faqs = [
    { question: 'Do I need an appointment, or can I walk in?', answer: 'Walk-ins are always welcome! However, calling ahead helps you skip the wait — especially on busy Fridays and Saturdays.', order: 1 },
    { question: 'What are your prices?', answer: 'Our prices range from 200 to 600 birr depending on the section and service.', order: 2 },
    { question: 'What makes the VIP section different?', answer: 'The VIP section gives you a premium private grooming experience with dedicated service, luxury seating, and personalized attention.', order: 3 },
    { question: 'Is there anything to do while I wait?', answer: "Absolutely! We have pool tables, games, and entertainment to keep the energy light and fun while you wait.", order: 4 },
    { question: "Do you cut children's hair?", answer: 'Yes! We have a dedicated Baby & Child section with patient barbers and a playful, welcoming atmosphere designed especially for kids.', order: 5 },
    { question: 'Where are you located?', answer: "We're in Hawassa, on the road that leads from Gabriel to Marsil, on the 1st floor of the building where Robe Gym is located.", order: 6 },
    { question: 'How can I contact you?', answer: 'You can reach us by phone at 0954763871, or follow us on TikTok and Instagram to see our latest work.', order: 7 },
  ]
  await db.fAQ.deleteMany({})
  await db.fAQ.createMany({ data: faqs })
}