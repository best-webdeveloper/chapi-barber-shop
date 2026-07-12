import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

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
  { key: 'faqTitle', value: 'Frequently Asked Questions' },
  { key: 'faqSubtitle', value: 'Everything you need to know before your visit' },
]

async function main() {
  console.log('Inserting FAQs and FAQ settings...')

  await db.fAQ.deleteMany({})
  await db.fAQ.createMany({ data: faqs })
  console.log(`✓ Inserted ${faqs.length} FAQs`)

  for (const s of settings) {
    await db.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    })
  }
  console.log(`✓ Inserted ${settings.length} FAQ settings`)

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
