export interface SiteSettings {
  [key: string]: string
}

export interface Owner {
  id: string
  name: string
  title: string
  bio: string
  image: string
  tiktok: string | null
  instagram: string | null
  phone: string | null
}

export interface GalleryImage {
  id: string
  url: string
  caption: string | null
  order: number
  featured: boolean
}

export interface Celebrity {
  id: string
  name: string
  role: string | null
  image: string
  order: number
}

export interface Video {
  id: string
  url: string
  platform: string
  caption: string | null
  thumbnail: string | null
  order: number
}

export interface Service {
  id: string
  name: string
  description: string
  priceFrom: number
  priceTo: number
  icon: string | null
  featured: boolean
  order: number
}

export interface Amenity {
  id: string
  title: string
  description: string
  icon: string | null
  order: number
}

export interface Testimonial {
  id: string
  name: string
  role: string | null
  content: string
  rating: number
  order: number
}

export interface OpeningHour {
  id: string
  day: string
  open: string
  close: string
  closed: boolean
  order: number
}

export interface FAQ {
  id: string
  question: string
  answer: string
  order: number
}

export interface Booking {
  id: string
  name: string
  phone: string
  service: string
  barber: string | null
  date: string | null
  time: string | null
  notes: string | null
  status: string
  createdAt: string
  updatedAt: string
}

export interface Barber {
  id: string
  name: string
  role: string
  bio: string | null
  image: string
  specialties: string | null
  experience: string | null
  instagram: string | null
  featured: boolean
  order: number
}

export interface Offer {
  id: string
  title: string
  description: string
  badge: string | null
  icon: string | null
  active: boolean
  order: number
}

export interface Transformation {
  id: string
  before: string
  after: string
  label: string
  order: number
  active: boolean
}

export interface Achievement {
  id: string
  title: string
  value: string
  description: string
  icon: string
  color: string
  order: number
}

export interface SiteContent {
  settings: SiteSettings
  owner: Owner | null
  gallery: GalleryImage[]
  celebrities: Celebrity[]
  videos: Video[]
  services: Service[]
  amenities: Amenity[]
  testimonials: Testimonial[]
  openingHours: OpeningHour[]
  faqs: FAQ[]
  barbers: Barber[]
  offers: Offer[]
  transformations: Transformation[]
  achievements: Achievement[]
  /** True when the DB tables don't exist yet (first deploy, before /api/setup). */
  setupNeeded?: boolean
}
