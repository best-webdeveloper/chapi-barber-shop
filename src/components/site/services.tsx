'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Scissors, Baby, Check, ArrowRight, ChevronLeft, ChevronRight, Sparkles, Star } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/hooks/use-language'
import type { Service } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ServicesProps {
  services: Service[]
  title: string
  subtitle: string
  onBookClick: () => void
}

const iconMap: Record<string, typeof Crown> = {
  crown: Crown,
  scissors: Scissors,
  baby: Baby,
}

export function Services({ services, title, subtitle, onBookClick }: ServicesProps) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(0)

  const goTo = useCallback((dir: number) => {
    setDirection(dir)
    setActive((prev) => {
      const next = prev + dir
      if (next < 0) return services.length - 1
      if (next >= services.length) return 0
      return next
    })
  }, [services.length])

  if (!services.length) return null

  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, #1a1208 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, #221a0e 0%, transparent 50%), linear-gradient(180deg, #0d0b09 0%, #14110d 50%, #0d0b09 100%)',
      }}
    >
      {/* Animated warm glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(212,160,86,0.15), transparent 70%)', filter: 'blur(80px)' }}
      />

      {/* Floating decorative scissors */}
      <motion.div
        animate={{ rotate: 360, y: [0, -15, 0] }}
        transition={{ rotate: { duration: 35, repeat: Infinity, ease: 'linear' }, y: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute top-[15%] left-[4%] hidden lg:block pointer-events-none"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: 'rgba(212,160,86,0.2)' }} />
          <div className="relative h-16 w-16 rounded-full flex items-center justify-center" style={{ background: 'rgba(13,11,9,0.6)', border: '2px solid rgba(212,160,86,0.25)', backdropFilter: 'blur(8px)' }}>
            <Scissors className="h-6 w-6" style={{ color: '#d4a056' }} />
          </div>
        </div>
      </motion.div>

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,86,0.6), transparent)' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.pricing} light />

        {/* 3D Carousel */}
        <div className="mt-16 relative" style={{ perspective: '1400px' }}>
          <div className="relative h-[580px] flex items-center justify-center">
            <AnimatePresence mode="popLayout" custom={direction}>
              {services.map((service, i) => {
                const total = services.length
                let offset = i - active
                // Normalize offset to shortest path (-floor(n/2) .. floor(n/2))
                if (offset > total / 2) offset -= total
                if (offset < -total / 2) offset += total
                const isCenter = offset === 0
                const isVisible = Math.abs(offset) <= 1
                if (!isVisible) return null

                const Icon = (service.icon && iconMap[service.icon]) || Scissors
                const featured = service.featured
                const xOffset = offset === 0 ? 0 : offset < 0 ? -1 : 1

                return (
                  <motion.div
                    key={service.id}
                    layout
                    custom={direction}
                    initial={{
                      opacity: 0,
                      scale: 0.7,
                      x: xOffset * 280,
                      rotateY: xOffset * -45,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    animate={{
                      opacity: isCenter ? 1 : 0.55,
                      scale: isCenter ? 1 : 0.82,
                      x: xOffset * 200,
                      rotateY: xOffset * -30,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.7,
                      x: xOffset * -280,
                      rotateY: xOffset * 45,
                    }}
                    transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="absolute w-[86%] sm:w-[420px] max-w-md"
                    onClick={() => !isCenter && setActive(i)}
                  >
                    <div
                      className={cn('relative rounded-3xl overflow-hidden')}
                      style={{
                        background: isCenter
                          ? featured
                            ? 'linear-gradient(145deg, rgba(212,160,86,0.18) 0%, #1a1208 45%, #0d0b09 100%)'
                            : 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, #1a1208 45%, #0d0b09 100%)'
                          : 'rgba(13,11,9,0.8)',
                        border: isCenter
                          ? featured
                            ? '2px solid rgba(240,200,120,0.55)'
                            : '1px solid rgba(212,160,86,0.3)'
                          : '1px solid rgba(255,255,255,0.06)',
                        boxShadow: isCenter
                          ? featured
                            ? '0 30px 80px rgba(0,0,0,0.6), 0 12px 40px rgba(212,160,86,0.25), inset 0 1px 0 rgba(255,232,180,0.15)'
                            : '0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)'
                          : '0 12px 30px rgba(0,0,0,0.4)',
                        cursor: isCenter ? 'default' : 'pointer',
                      }}
                    >
                      {/* Top gradient strip for featured */}
                      {featured && isCenter && (
                        <div className="h-1.5" style={{ background: 'linear-gradient(to right, #b8843a, #f0c878, #e8c878, #d4a056, #b8843a)' }} />
                      )}

                      {/* Moving sheen on featured center card */}
                      {featured && isCenter && (
                        <motion.div
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
                          className="absolute top-0 bottom-0 w-[40%] pointer-events-none z-[1]"
                          style={{
                            background: 'linear-gradient(90deg, transparent, rgba(255,232,180,0.08), transparent)',
                            filter: 'blur(20px)',
                          }}
                        />
                      )}

                      <div className="relative p-7 lg:p-8">
                        {/* Featured badge */}
                        {featured && isCenter && (
                          <div className="flex items-center justify-between mb-5">
                            <motion.div
                              initial={{ scale: 0, rotate: -15 }}
                              animate={{ scale: 1, rotate: -6 }}
                              className="px-4 py-1.5 rounded-full text-xs font-black tracking-wider flex items-center gap-1.5"
                              style={{
                                background: 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)',
                                color: '#1a1208',
                                boxShadow: '0 4px 14px rgba(212,160,86,0.4)',
                              }}
                            >
                              <Crown className="h-3.5 w-3.5" />
                              {t.services.popular}
                            </motion.div>
                            <div className="flex gap-0.5">
                              {[0,1,2,3,4].map(s => (
                                <Star key={s} className="h-3.5 w-3.5" style={{ color: '#f0c878', fill: '#f0c878' }} />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Icon + Name */}
                        <div className="flex items-center gap-4 mb-5">
                          <motion.div
                            whileHover={isCenter ? { rotate: 10, scale: 1.1 } : {}}
                            className="h-16 w-16 rounded-2xl flex items-center justify-center shrink-0"
                            style={
                              featured && isCenter
                                ? {
                                    background: 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)',
                                    color: '#1a1208',
                                    boxShadow: '0 8px 24px rgba(212,160,86,0.4), inset 0 1px 0 rgba(255,232,180,0.4)',
                                  }
                                : {
                                    background: 'rgba(212,160,86,0.15)',
                                    border: '1px solid rgba(212,160,86,0.35)',
                                    color: '#f0c878',
                                  }
                            }
                          >
                            <Icon className="h-8 w-8" />
                          </motion.div>
                          <div>
                            <h3 className="font-display text-2xl font-bold" style={{ color: '#ffffff', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                              {service.name}
                            </h3>
                            <p className="text-[11px] font-bold tracking-[0.2em] uppercase mt-1" style={{ color: '#f0c878' }}>
                              {t.eyebrows.pricing}
                            </p>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm leading-relaxed mb-5" style={{ color: '#d6d3d1' }}>
                          {service.description}
                        </p>

                        {/* Price — BIG and BOLD */}
                        <div className="pb-5 mb-5" style={{ borderBottom: '1px solid rgba(212,160,86,0.2)' }}>
                          <div className="flex items-baseline gap-2">
                            <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: '#a8a29e' }}>{t.services.from}</span>
                            <span className="font-display text-5xl font-black" style={{
                              background: 'linear-gradient(135deg, #fde8b8, #f0c878, #d4a056)',
                              WebkitBackgroundClip: 'text',
                              backgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                              filter: 'drop-shadow(0 2px 8px rgba(212,160,86,0.4))',
                            }}>{service.priceFrom}</span>
                            <span className="text-lg" style={{ color: '#a8a29e' }}>– {service.priceTo}</span>
                            <span className="text-sm font-medium" style={{ color: '#d4a056' }}>{t.services.birr}</span>
                          </div>
                        </div>

                        {/* Features */}
                        <ul className="space-y-3">
                          {[
                            t.services.features.expertBarbers,
                            t.services.features.premiumProducts,
                            featured ? t.services.features.priorityBooking : t.services.features.walkinsWelcome,
                            featured ? t.services.features.privateLuxury : t.services.features.relaxedAtmosphere,
                          ].map((feat, fi) => (
                            <li key={fi} className="flex items-start gap-3 text-sm" style={{ color: '#e7e5e4' }}>
                              <div className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: 'rgba(212,160,86,0.2)', border: '1px solid rgba(212,160,86,0.4)' }}>
                                <Check className="h-3 w-3" style={{ color: '#f0c878' }} />
                              </div>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        {/* CTA button */}
                        {isCenter && (
                          <Button
                            onClick={(e) => { e.stopPropagation(); onBookClick() }}
                            className="mt-7 w-full font-bold tracking-wide h-12 text-base relative overflow-hidden"
                            style={
                              featured
                                ? {
                                    background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
                                    color: '#1a1208',
                                    boxShadow: '0 8px 24px rgba(212,160,86,0.45), inset 0 1px 0 rgba(255,232,180,0.35)',
                                    border: '1px solid rgba(255,232,180,0.3)',
                                  }
                                : {
                                    background: 'rgba(212,160,86,0.12)',
                                    color: '#f0d090',
                                    border: '1px solid rgba(212,160,86,0.45)',
                                    backdropFilter: 'blur(10px)',
                                  }
                            }
                          >
                            {t.services.bookThisSection}
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => goTo(-1)}
            className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-12 w-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: 'rgba(13,11,9,0.8)',
              border: '1px solid rgba(212,160,86,0.35)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" style={{ color: '#f0c878' }} />
          </button>
          <button
            onClick={() => goTo(1)}
            className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-12 w-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: 'rgba(13,11,9,0.8)',
              border: '1px solid rgba(212,160,86,0.35)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" style={{ color: '#f0c878' }} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2.5 mt-8">
            {services.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                className="h-2.5 rounded-full transition-all"
                style={
                  i === active
                    ? {
                        width: '2.75rem',
                        background: 'linear-gradient(to right, #f0c878, #d4a056)',
                        boxShadow: '0 0 12px rgba(212,160,86,0.5)',
                      }
                    : {
                        width: '0.625rem',
                        background: 'rgba(168,162,158,0.4)',
                      }
                }
              />
            ))}
          </div>

          {/* Swipe hint */}
          <p className="text-center text-[11px] mt-3 tracking-wider uppercase" style={{ color: '#78716c' }}>
            ← Swipe / tap arrows to explore →
          </p>
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-sm max-w-xl mx-auto"
          style={{ color: '#a8a29e' }}
        >
          {t.services.finalPricingNote}
        </motion.p>
      </div>
    </section>
  )
}
