'use client'

import { motion } from 'framer-motion'
import { Gift, Users, Crown, Tag, Sparkles, Star } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { useLanguage } from '@/hooks/use-language'
import type { Offer } from '@/lib/types'

interface OffersProps {
  offers: Offer[]
  title: string
  subtitle: string
  ctaText?: string
  onBookClick: () => void
}

const iconMap: Record<string, typeof Gift> = {
  gift: Gift,
  users: Users,
  crown: Crown,
  tag: Tag,
  sparkles: Sparkles,
  star: Star,
}

export function Offers({ offers, title, subtitle, ctaText, onBookClick }: OffersProps) {
  const { t } = useLanguage()
  if (!offers.length) return null

  return (
    <section className="relative py-20 lg:py-28 texture-grunge overflow-hidden noise-overlay">
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-bronze/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-bronze/8 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.deals} light />

        <div className="mt-14 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {offers.map((offer, i) => {
            const Icon = (offer.icon && iconMap[offer.icon]) || Tag
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 40, rotateX: -10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8 }}
                className="group relative perspective-1000"
              >
                <div className="relative preserve-3d h-full rounded-3xl glass-dark border border-bronze/20 card-premium-dark overflow-hidden">
                  {/* Top gradient strip */}
                  <div className="h-1 bg-gradient-to-r from-bronze-dark via-bronze to-bronze-light" />

                  {/* Badge */}
                  {offer.badge && (
                    <div className="absolute top-5 right-5 z-10">
                      <motion.span
                        initial={{ scale: 0, rotate: -15 }}
                        whileInView={{ scale: 1, rotate: -8 }}
                        viewport={{ once: true }}
                        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.3 + i * 0.1 }}
                        className="inline-block px-3 py-1.5 rounded-full bg-bronze text-charcoal-deep text-xs font-black tracking-wider uppercase shadow-lg shadow-bronze/30"
                      >
                        {offer.badge}
                      </motion.span>
                    </div>
                  )}

                  <div className="p-7 lg:p-8">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      className="h-14 w-14 rounded-2xl bg-bronze/15 border border-bronze/30 flex items-center justify-center mb-5 group-hover:bg-bronze transition-colors"
                    >
                      <Icon className="h-7 w-7 text-bronze group-hover:text-charcoal-deep transition-colors" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-xl text-stone-50">
                      {offer.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-sm text-stone-400 leading-relaxed">
                      {offer.description}
                    </p>

                    {/* CTA */}
                    <button
                      onClick={onBookClick}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-bronze hover:text-bronze-light transition-colors group/btn"
                    >
                      {ctaText || 'Claim this offer'}
                      <motion.span
                        className="inline-block"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        →
                      </motion.span>
                    </button>
                  </div>

                  {/* Decorative corner */}
                  <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-bronze/5 group-hover:bg-bronze/10 transition-colors" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
