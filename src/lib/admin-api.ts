'use client'

import type {
  GalleryImage,
  Celebrity,
  Video,
  Service,
  Amenity,
  Testimonial,
  OpeningHour,
  Owner,
  FAQ,
  Barber,
  Offer,
  Transformation,
  Achievement,
} from '@/lib/types'

/**
 * Admin API client for CRUD operations on site content.
 */

export async function updateSettings(settings: Record<string, string>): Promise<void> {
  const res = await fetch('/api/admin/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ settings }),
  })
  if (!res.ok) throw new Error('Failed to update settings')
}

export async function updateOwner(data: Partial<Owner>): Promise<Owner> {
  const res = await fetch('/api/admin/owner', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to update owner')
  const data2 = await res.json()
  return data2.owner
}

// Generic list item CRUD helper
function makeCrud<T extends { id: string }>(endpoint: string) {
  return {
    async create(data: Partial<T>): Promise<T> {
      const res = await fetch(`/api/admin/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(`Failed to create`)
      const json = await res.json()
      return json.item
    },
    async update(id: string, data: Partial<T>): Promise<T> {
      const res = await fetch(`/api/admin/${endpoint}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...data }),
      })
      if (!res.ok) throw new Error(`Failed to update`)
      const json = await res.json()
      return json.item
    },
    async remove(id: string): Promise<void> {
      const res = await fetch(`/api/admin/${endpoint}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error(`Failed to delete`)
    },
  }
}

export const galleryApi = makeCrud<GalleryImage>('gallery')
export const celebritiesApi = makeCrud<Celebrity>('celebrities')
export const videosApi = makeCrud<Video>('videos')
export const servicesApi = makeCrud<Service>('services')
export const amenitiesApi = makeCrud<Amenity>('amenities')
export const testimonialsApi = makeCrud<Testimonial>('testimonials')
export const hoursApi = makeCrud<OpeningHour>('opening-hours')
export const faqsApi = makeCrud<FAQ>('faqs')
export const barbersApi = makeCrud<Barber>('barbers')
export const offersApi = makeCrud<Offer>('offers')
export const transformationsApi = makeCrud<Transformation>('transformations')
export const achievementsApi = makeCrud<Achievement>('achievements')

export async function logout(): Promise<void> {
  await fetch('/api/admin/logout', { method: 'POST' })
}
