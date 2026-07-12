'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Instagram, Scissors, Award, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { useLanguage } from '@/hooks/use-language'
import type { Barber } from '@/lib/types'
import { cn } from '@/lib/utils'

interface TeamProps {
  barbers: Barber[]
  title: string
  subtitle: string
  followLabel?: string
}

export function Team({ barbers, title, subtitle, followLabel }: TeamProps) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)

  const goTo = useCallback((dir: number) => {
    setActive((prev) => {
      const next = prev + dir
      if (next < 0) return barbers.length - 1
      if (next >= barbers.length) return 0
      return next
    })
  }, [barbers.length])

  if (!barbers.length) return null

  return (
    <section
      id="team"
      className="relative py-16 lg:py-24 texture-marble-dark overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-72 w-[600px] rounded-full bg-bronze/8 blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.theCrew} light />

        {/* 3D carousel with peek */}
        <div className="mt-12 relative" style={{ perspective: '1000px' }}>
          <div className="relative h-[400px] flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {barbers.map((barber, i) => {
                const offset = i - active
                const normalizedOffset = ((offset + barbers.length / 2) % barbers.length) - Math.floor(barbers.length / 2)
                const isCenter = normalizedOffset === 0
                const isVisible = Math.abs(normalizedOffset) <= 1
                if (!isVisible) return null
                const xOffset = normalizedOffset === 0 ? 0 : normalizedOffset < 0 ? -1 : 1

                return (
                  <motion.div
                    key={barber.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8, x: xOffset * 200 }}
                    animate={{
                      opacity: isCenter ? 1 : 0.4,
                      scale: isCenter ? 1 : 0.78,
                      x: xOffset * 170,
                      rotateY: xOffset * -20,
                      zIndex: 10 - Math.abs(normalizedOffset),
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', damping: 26, stiffness: 280 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="absolute w-[78%] sm:w-[300px] max-w-xs"
                    onClick={() => !isCenter && setActive(i)}
                  >
                    <div className={cn(
                      'relative rounded-3xl overflow-hidden glass-dark border transition-all',
                      isCenter ? 'border-bronze/40 card-premium-dark' : 'border-white/10'
                    )}>
                      {/* Image — smaller, aspect 3/4, no crop */}
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <img
                          src={barber.image}
                          alt={barber.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/20 to-transparent" />

                        {barber.featured && (
                          <div className="absolute top-3 right-3">
                            <div className="h-8 w-8 rounded-full bg-bronze flex items-center justify-center shadow-lg shadow-bronze/40">
                              <Award className="h-4 w-4 text-charcoal-deep" />
                            </div>
                          </div>
                        )}

                        {barber.experience && (
                          <div className="absolute top-3 left-3">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full glass-dark text-[9px] font-bold text-bronze uppercase">
                              <Sparkles className="h-2.5 w-2.5 fill-current" />
                              {barber.experience}
                            </span>
                          </div>
                        )}

                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <p className="font-display font-bold text-sm text-stone-50">{barber.name}</p>
                          <p className="text-[10px] text-bronze tracking-wider uppercase mt-0.5">{barber.role}</p>
                        </div>
                      </div>

                      {/* Details — center only, bio not truncated */}
                      {isCenter && (
                        <div className="p-4">
                          {barber.bio && (
                            <p className="text-[11px] text-stone-400 leading-relaxed line-clamp-3">{barber.bio}</p>
                          )}
                          {barber.specialties && (
                            <div className="mt-2 flex items-start gap-1.5">
                              <Scissors className="h-3 w-3 text-bronze shrink-0 mt-0.5" />
                              <p className="text-[10px] text-stone-500 leading-relaxed">{barber.specialties}</p>
                            </div>
                          )}
                          {barber.instagram && (
                            <a
                              href={barber.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 text-[10px] text-stone-500 hover:text-bronze transition-colors min-h-[44px] flex items-center"
                            >
                              <Instagram className="h-3.5 w-3.5" /> {followLabel || 'Follow'}
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Arrows — 44px */}
          <button onClick={() => goTo(-1)} className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze transition-all">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => goTo(1)} className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze transition-all">
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-2">
            {barbers.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-bronze' : 'w-2 bg-stone-700')} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
