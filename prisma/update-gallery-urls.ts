import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

const localGalleryImages = [
  { url: '/gallery/work-01.png', caption: 'Sharp fade cut' },
  { url: '/gallery/work-02.png', caption: 'Classic style' },
  { url: '/gallery/work-03.png', caption: 'Precision line up' },
  { url: '/gallery/work-04.png', caption: 'Fresh look' },
  { url: '/gallery/work-05.png', caption: 'Modern cut' },
  { url: '/gallery/work-06.png', caption: 'Detail work' },
  { url: '/gallery/work-07.png', caption: 'Clean finish' },
  { url: '/gallery/work-08.png', caption: 'Signature style' },
  { url: '/gallery/work-09.png', caption: 'Beard grooming' },
  { url: '/gallery/work-10.png', caption: 'Texture fade' },
  { url: '/gallery/work-11.png', caption: 'Sharp edges' },
  { url: '/gallery/work-12.png', caption: 'Premium cut' },
  { url: '/gallery/work-13.png', caption: 'Style defined' },
  { url: '/gallery/work-14.png', caption: 'Crafted look' },
  { url: '/gallery/work-15.png', caption: 'Art in motion' },
  { url: '/gallery/work-16.png', caption: 'Defined lines' },
  { url: '/gallery/work-17.png', caption: 'Bold statement' },
  { url: '/gallery/work-18.png', caption: 'Refined finish' },
  { url: '/gallery/work-19.png', caption: 'Craftsmanship' },
  { url: '/gallery/work-20.png', caption: 'Final touch' },
]

async function main() {
  console.log('Updating gallery image URLs to local paths...')

  const images = await db.galleryImage.findMany({ orderBy: { order: 'asc' } })

  for (let i = 0; i < images.length && i < localGalleryImages.length; i++) {
    const img = images[i]
    const local = localGalleryImages[i]
    await db.galleryImage.update({
      where: { id: img.id },
      data: { url: local.url },
    })
    console.log(`✓ Updated ${img.order}: ${local.caption} -> ${local.url}`)
  }

  console.log('✅ Gallery URLs updated!')
}

main()
  .catch((e) => {
    console.error('Failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
