import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

/**
 * Public endpoint: returns all content needed to render the site.
 *
 * If the database tables don't exist yet (first deploy, before /api/setup has
 * been run), the queries will throw. Instead of returning a 500 (which would
 * leave the site stuck on the loading screen forever), we catch the error and
 * return EMPTY content with a `setupNeeded: true` flag. The frontend then shows
 * a friendly "Database setup needed" banner with a link to /api/setup.
 */
export async function GET() {
  try {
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
      setupNeeded: false,
    })
  } catch {
    // Database not set up yet (tables don't exist). Return empty content so
    // the site renders instead of showing an infinite loading screen. The
    // frontend checks `setupNeeded` and shows a setup banner.
    return NextResponse.json({
      settings: {} as Record<string, string>,
      owner: null,
      gallery: [],
      celebrities: [],
      videos: [],
      services: [],
      amenities: [],
      testimonials: [],
      openingHours: [],
      faqs: [],
      barbers: [],
      offers: [],
      transformations: [],
      achievements: [],
      setupNeeded: true,
    })
  }
}
