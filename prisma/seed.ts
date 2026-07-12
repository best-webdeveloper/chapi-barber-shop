import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

const galleryImages = [
  { url: '/gallery/work-01.png', caption: 'Sharp fade cut', order: 1, featured: true },
  { url: '/gallery/work-02.png', caption: 'Classic style', order: 2, featured: true },
  { url: '/gallery/work-03.png', caption: 'Precision line up', order: 3, featured: true },
  { url: '/gallery/work-04.png', caption: 'Fresh look', order: 4 },
  { url: '/gallery/work-05.png', caption: 'Modern cut', order: 5 },
  { url: '/gallery/work-06.png', caption: 'Detail work', order: 6 },
  { url: '/gallery/work-07.png', caption: 'Clean finish', order: 7 },
  { url: '/gallery/work-08.png', caption: 'Signature style', order: 8, featured: true },
  { url: '/gallery/work-09.png', caption: 'Beard grooming', order: 9 },
  { url: '/gallery/work-10.png', caption: 'Texture fade', order: 10 },
  { url: '/gallery/work-11.png', caption: 'Sharp edges', order: 11 },
  { url: '/gallery/work-12.png', caption: 'Premium cut', order: 12 },
  { url: '/gallery/work-13.png', caption: 'Style defined', order: 13 },
  { url: '/gallery/work-14.png', caption: 'Crafted look', order: 14 },
  { url: '/gallery/work-15.png', caption: 'Art in motion', order: 15 },
  { url: '/gallery/work-16.png', caption: 'Defined lines', order: 16 },
  { url: '/gallery/work-17.png', caption: 'Bold statement', order: 17 },
  { url: '/gallery/work-18.png', caption: 'Refined finish', order: 18 },
  { url: '/gallery/work-19.png', caption: 'Craftsmanship', order: 19 },
  { url: '/gallery/work-20.png', caption: 'Final touch', order: 20 },
]

const celebrities = [
  { name: 'Neway Debebe', role: 'Celebrity Client', image: '/celebrities/neway-debebe.webp', order: 1 },
  { name: 'Adonay Berhane', role: 'Celebrity Client', image: '/celebrities/adonay-berhane.jpg', order: 2 },
  { name: 'Adane Arega', role: 'Celebrity Client', image: '/celebrities/adane-arega.jpg', order: 3 },
  { name: 'Fanta Sintayehu', role: 'Celebrity Client', image: '/celebrities/fanta-sintayehu.webp', order: 4 },
  { name: 'Thomas Hailu', role: 'Celebrity Client', image: '/celebrities/thomas-hailu.jpg', order: 5 },
]

const videos = [
  { url: 'https://vm.tiktok.com/ZSCwwfsuE/', platform: 'tiktok', caption: 'Behind the chair', order: 1 },
  { url: 'https://vm.tiktok.com/ZSCwwURRc/', platform: 'tiktok', caption: 'Fresh transformation', order: 2 },
  { url: 'https://vm.tiktok.com/ZSCwwUcSe/', platform: 'tiktok', caption: 'Signature work', order: 3 },
  { url: 'https://vm.tiktok.com/ZSCwweUsx/', platform: 'tiktok', caption: 'In the moment', order: 4 },
  { url: 'https://vm.tiktok.com/ZSCwwMgKf/', platform: 'tiktok', caption: 'The craft', order: 5 },
]

const services = [
  { name: 'VIP Section', description: 'Premium private grooming experience with dedicated service, luxury seating, and personalized attention for an elevated barber experience.', priceFrom: 400, priceTo: 600, icon: 'crown', featured: true, order: 1 },
  { name: 'Normal Section', description: 'Expert haircuts and grooming in our main section. Quality craftsmanship at an honest price, every single visit.', priceFrom: 200, priceTo: 400, icon: 'scissors', featured: false, order: 2 },
  { name: 'Baby & Child Section', description: 'A gentle, fun, and welcoming space designed especially for kids. Patient barbers and a playful atmosphere for the little ones.', priceFrom: 200, priceTo: 350, icon: 'baby', featured: false, order: 3 },
]

const amenities = [
  { title: 'Pool Tables', description: 'Play a game of pool while you wait for your turn in the chair. Always fun, always relaxed.', icon: 'pool', order: 1 },
  { title: 'Games & Entertainment', description: 'Enjoy a variety of games and entertainment that keep the energy light and the vibe happy.', icon: 'gamepad', order: 2 },
  { title: 'Always Fun, Always Happy', description: 'More than a barbershop — a place where good company and great cuts come together.', icon: 'smile', order: 3 },
  { title: 'Premium Comfort', description: 'Comfortable seating, great music, and a welcoming atmosphere from the moment you walk in.', icon: 'armchair', order: 4 },
]

const testimonials = [
  { name: 'Yonas T.', role: 'Regular Client', content: 'Best barber in Hawassa, hands down. Chapi and the team treat you like family. The VIP section is worth every birr.', rating: 5, order: 1 },
  { name: 'Dawit M.', role: 'VIP Member', content: 'The attention to detail is unreal. Plus the pool tables make the wait feel like hanging out with friends.', rating: 5, order: 2 },
  { name: 'Selam A.', role: 'Mom of two', content: 'My kids actually look forward to haircuts now. The child section is so welcoming and the barbers are so patient.', rating: 5, order: 3 },
]

const openingHours = [
  { day: 'Monday', open: '09:00', close: '20:00', closed: false, order: 1 },
  { day: 'Tuesday', open: '09:00', close: '20:00', closed: false, order: 2 },
  { day: 'Wednesday', open: '09:00', close: '20:00', closed: false, order: 3 },
  { day: 'Thursday', open: '09:00', close: '20:00', closed: false, order: 4 },
  { day: 'Friday', open: '09:00', close: '21:00', closed: false, order: 5 },
  { day: 'Saturday', open: '09:00', close: '21:00', closed: false, order: 6 },
  { day: 'Sunday', open: '10:00', close: '18:00', closed: false, order: 7 },
]

const faqs = [
  { question: 'Do I need an appointment, or can I walk in?', answer: 'Walk-ins are always welcome! However, calling ahead helps you skip the wait — especially on busy Fridays and Saturdays. You can also message us on WhatsApp to reserve your slot.', order: 1 },
  { question: 'What are your prices?', answer: 'Our prices range from 200 to 600 birr depending on the section and service. The VIP section offers a premium private experience, the Normal section delivers expert cuts at an honest price, and our Baby & Child section is specially designed for the little ones.', order: 2 },
  { question: 'What makes the VIP section different?', answer: 'The VIP section gives you a premium private grooming experience with dedicated service, luxury seating, and personalized attention. It\'s perfect for those who want an elevated, relaxed barbershop experience.', order: 3 },
  { question: 'Is there anything to do while I wait?', answer: 'Absolutely! We have pool tables, games, and entertainment to keep the energy light and fun while you wait for your turn. At Chapi, it\'s always fun, always happy.', order: 4 },
  { question: 'Do you cut children\'s hair?', answer: 'Yes! We have a dedicated Baby & Child section with patient barbers and a playful, welcoming atmosphere designed especially for kids. Your little ones will actually look forward to their haircut.', order: 5 },
  { question: 'Where are you located?', answer: 'We\'re in Hawassa, on the road that leads from Gabriel to Marsil, on the 1st floor of the building where Robe Gym is located. You can\'t miss it — just look for the Robe Gym building!', order: 6 },
  { question: 'How can I contact you?', answer: 'You can reach us by phone at 0954763871, or follow us on TikTok and Instagram to see our latest work. We\'re also available on WhatsApp for quick bookings.', order: 7 },
]

const settings = [
  { key: 'siteName', value: 'CHAPI BARBER SHOP' },
  { key: 'tagline', value: 'Where Every Cut Tells a Story' },
  { key: 'heroTitle', value: 'CHAPI BARBER SHOP' },
  { key: 'heroSubtitle', value: 'Premium cuts. Iconic style. Always fun, always happy.' },
  { key: 'heroDescription', value: 'Hawassa\'s most loved barbershop — where craftsmanship meets character. From sharp fades to celebrity-grade grooming, every visit is an experience.' },
  { key: 'heroBadge', value: 'Hawassa\'s #1 Premium Barbershop' },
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

const owner = {
  name: 'Chapi',
  title: 'Master Barber & Founder',
  bio: 'Chapi turned a passion for precision into Hawassa\'s most iconic barbershop. With an eye for detail and a heart for people, every cut is a signature — and every client leaves feeling like the best version of themselves. Always fun, always happy.',
  image: '/owner/chapi-owner.webp',
  tiktok: 'https://vm.tiktok.com/ZS9MyXvTTtSyx-IvY4k/',
  instagram: 'https://www.instagram.com/chapi_lv?igsh=MWJ1NHV6aHhxeThhZw==',
  phone: '0954763871',
}

async function main() {
  console.log('Checking database...')

  // Check if database is already seeded (has settings)
  const existingSettings = await db.setting.count()
  if (existingSettings > 0) {
    console.log(`✓ Database already has ${existingSettings} settings — skipping seed (preserving existing data)`)
    return
  }

  console.log('Database is empty — seeding initial content...')

  // Settings
  for (const s of settings) {
    await db.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    })
  }
  console.log(`✓ Seeded ${settings.length} settings`)

  // Owner
  await db.owner.deleteMany({})
  await db.owner.create({ data: owner })
  console.log('✓ Seeded owner')

  // Gallery
  await db.galleryImage.deleteMany({})
  await db.galleryImage.createMany({ data: galleryImages })
  console.log(`✓ Seeded ${galleryImages.length} gallery images`)

  // Celebrities
  await db.celebrity.deleteMany({})
  await db.celebrity.createMany({ data: celebrities })
  console.log(`✓ Seeded ${celebrities.length} celebrities`)

  // Videos
  await db.video.deleteMany({})
  await db.video.createMany({ data: videos })
  console.log(`✓ Seeded ${videos.length} videos`)

  // Services
  await db.service.deleteMany({})
  await db.service.createMany({ data: services })
  console.log(`✓ Seeded ${services.length} services`)

  // Amenities
  await db.amenity.deleteMany({})
  await db.amenity.createMany({ data: amenities })
  console.log(`✓ Seeded ${amenities.length} amenities`)

  // Testimonials
  await db.testimonial.deleteMany({})
  await db.testimonial.createMany({ data: testimonials })
  console.log(`✓ Seeded ${testimonials.length} testimonials`)

  // Opening hours
  await db.openingHour.deleteMany({})
  await db.openingHour.createMany({ data: openingHours })
  console.log(`✓ Seeded ${openingHours.length} opening hours`)

  // FAQs
  await db.fAQ.deleteMany({})
  await db.fAQ.createMany({ data: faqs })
  console.log(`✓ Seeded ${faqs.length} FAQs`)

  console.log('✅ Seeding complete!')
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
