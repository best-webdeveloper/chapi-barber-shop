import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

/**
 * Public endpoint: returns all content needed to render the site.
 */
export async function GET() {
  const [settings, owner, gallery, celebrities, videos, services, amenities, testimonials, openingHours, faqs, barbers, offers, transformations, achievements] = await Promise.all([
    db.setting.findMany(),
    db.owner.findFirst(),
    db.galleryImage.findMany({ orderBy: { order: 'asc' } }),
    db.celebrity.findMany({ orderBy: { order: 'asc' } }),
    db.video.findMany({ orderBy: { order: 'asc' } }),
    db.service.findMany({ orderBy: { order: 'asc' } }),
    db.amenity.findMany({ orderBy: { order: 'asc' } }),
    db.testimonial.findMany({ orderBy: { order: 'asc' } }),
    db.openingHour.findMany({ orderBy: { order: 'asc' } }),
    db.fAQ.findMany({ orderBy: { order: 'asc' } }),
    db.barber.findMany({ orderBy: { order: 'asc' } }),
    db.offer.findMany({ where: { active: true }, orderBy: { order: 'asc' } }),
    db.transformation.findMany({ where: { active: true }, orderBy: { order: 'asc' } }),
    db.achievement.findMany({ orderBy: { order: 'asc' } }),
  ])

  // Convert settings array to a key-value object
  const settingsMap: Record<string, string> = {}
  for (const s of settings) {
    settingsMap[s.key] = s.value
  }

  return NextResponse.json({
    settings: settingsMap,
    owner,
    gallery,
    celebrities,
    videos,
    services,
    amenities,
    testimonials,
    openingHours,
    faqs,
    barbers,
    offers,
    transformations,
    achievements,
  })
}
