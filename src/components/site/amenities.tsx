'use client'

import { motion } from 'framer-motion'
import { Target, Gamepad2, Smile, Armchair, Sparkles, Coffee, Trophy } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { useLanguage } from '@/hooks/use-language'
import type { Amenity } from '@/lib/types'

interface AmenitiesProps {
  amenities: Amenity[]
  title: string
  subtitle: string
}

const iconMap: Record<string, typeof Target> = {
  pool: Target,
  gamepad: Gamepad2,
  smile: Smile,
  armchair: Armchair,
  sparkles: Sparkles,
  coffee: Coffee,
  trophy: Trophy,
  target: Target,
}

export function Amenities({ amenities, title, subtitle }: AmenitiesProps) {
  const { t } = useLanguage()

  if (!amenities.length) return null

  return (
    <section className="relative py-16 lg:py-24 texture-plaster overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bronze/40 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.theExperience} />

        {/* 2x2 on mobile, 4-column on desktop — compact, no scroll */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 max-w-6xl mx-auto">
          {amenities.map((amenity, i) => {
            const Icon = (amenity.icon && iconMap[amenity.icon]) || Sparkles
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl bg-charcoal border border-bronze/15 hover:border-bronze/40 p-5 card-premium overflow-hidden transition-all">
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-bronze/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon — 48px, changes color on hover */}
                  <div className="relative h-12 w-12 rounded-xl bg-bronze/15 border border-bronze/25 flex items-center justify-center mb-4 group-hover:bg-bronze transition-colors duration-500">
                    <Icon className="h-6 w-6 text-bronze group-hover:text-charcoal-deep transition-colors duration-500" />
                  </div>

                  <h3 className="relative font-display font-bold text-base text-stone-50">
                    {amenity.title}
                  </h3>
                  <p className="relative mt-1.5 text-xs text-stone-400 leading-relaxed">
                    {amenity.description}
                  </p>

                  {/* Decorative number */}
                  <span className="absolute top-4 right-5 font-display text-3xl font-black text-white/5 group-hover:text-bronze/10 transition-colors duration-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
