'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Scissors,
  Star,
  Quote,
  MessageSquarePlus,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import type { Testimonial } from '@/lib/types'

interface TestimonialsProps {
  testimonials: Testimonial[]
  title?: string
  subtitle?: string
  onLeaveReview: () => void
}

export function Testimonials({ testimonials, title, subtitle, onLeaveReview }: TestimonialsProps) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback(
    (dir: number) => {
      setActive((prev) => {
        const next = prev + dir
        if (next < 0) return testimonials.length - 1
        if (next >= testimonials.length) return 0
        return next
      })
    },
    [testimonials.length]
  )

  // Auto-slide every 5 seconds (pauses on hover)
  useEffect(() => {
    if (paused || testimonials.length <= 1) return
    const timer = setInterval(() => goTo(1), 5000)
    return () => clearInterval(timer)
  }, [goTo, paused, testimonials.length])

  if (!testimonials.length) return null

  return (
    <section
      id="testimonials"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 30%, #1a1208 0%, transparent 50%), linear-gradient(180deg, #0d0b09, #14110d)',
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,86,0.6), transparent)' }}
      />

      {/* Animated gold glow blobs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.18, 0.36, 0.18] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 h-[420px] w-[420px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212,160,86,0.2), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.3, 0.12] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-1/4 right-1/4 h-[460px] w-[460px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(240,200,120,0.14), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Floating decorative scissors (rotating) */}
      <motion.div
        animate={{ rotate: 360, y: [0, -15, 0] }}
        transition={{
          rotate: { duration: 38, repeat: Infinity, ease: 'linear' },
          y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-[14%] right-[6%] hidden lg:block pointer-events-none"
      >
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{ background: 'rgba(212,160,86,0.22)' }}
          />
          <div
            className="relative h-24 w-24 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(13,11,9,0.55)',
              border: '2px solid rgba(212,160,86,0.28)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <Scissors className="h-10 w-10" style={{ color: '#d4a056' }} />
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title with gold gradient text */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-4 justify-center"
          >
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
            <span
              className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase"
              style={{ color: '#f0c878' }}
            >
              {t.eyebrows.testimonials}
            </span>
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight"
            style={{
              background: 'linear-gradient(135deg, #fde8b8, #f0c878, #d4a056)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 12px rgba(212,160,86,0.3))',
            }}
          >
            {title || t.testimonials.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg leading-relaxed"
            style={{ color: '#a8a29e' }}
          >
            {subtitle || t.testimonials.subtitle}
          </motion.p>
        </div>

        {/* UNIQUE 3D slide carousel — flat center, deep side rotation, distinct from services */}
        <div
          className="relative"
          style={{ perspective: '1400px' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative h-[440px] flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {testimonials.map((testimonial, i) => {
                // Shortest-path normalization (fixes odd-length arrays)
                const total = testimonials.length
                let offset = i - active
                if (offset > total / 2) offset -= total
                if (offset < -total / 2) offset += total
                const isCenter = offset === 0
                const isVisible = Math.abs(offset) <= 1
                if (!isVisible) return null
                const xOffset = offset === 0 ? 0 : offset < 0 ? -1 : 1

                return (
                  <motion.div
                    key={testimonial.id}
                    layout
                    initial={{
                      opacity: 0,
                      scale: 0.6,
                      x: xOffset * 340,
                      rotateY: xOffset * -55,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    animate={{
                      opacity: isCenter ? 1 : 0.5,
                      scale: isCenter ? 1 : 0.8,
                      x: xOffset * 230,
                      rotateY: isCenter ? 0 : xOffset * -35,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.6,
                      x: xOffset * -340,
                      rotateY: xOffset * 55,
                    }}
                    transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="absolute w-[88%] sm:w-[460px] max-w-md"
                    onClick={() => !isCenter && setActive(i)}
                    whileHover={isCenter ? { y: -6 } : {}}
                  >
                    {/* Gold gradient border wrapper for center card */}
                    <div
                      className="rounded-3xl"
                      style={
                        isCenter
                          ? {
                              padding: '2px',
                              background: 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)',
                              boxShadow:
                                '0 30px 80px rgba(0,0,0,0.65), 0 12px 40px rgba(212,160,86,0.35), inset 0 1px 0 rgba(255,232,180,0.3)',
                            }
                          : {
                              padding: '1px',
                              background: 'rgba(212,160,86,0.22)',
                              boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
                            }
                      }
                    >
                      <div
                        className="relative rounded-3xl overflow-hidden p-7 lg:p-8"
                        style={{
                          background:
                            'radial-gradient(circle at 30% 0%, rgba(212,160,86,0.1), transparent 55%), #1a1208',
                        }}
                      >
                        {/* Large quote icon decoration */}
                        <Quote
                          className="absolute top-4 right-4 h-20 w-20 pointer-events-none"
                          style={{ color: 'rgba(240,200,120,0.15)' }}
                        />

                        {/* 5 gold stars (rating) */}
                        <div className="flex gap-1 mb-5 relative z-10">
                          {Array.from({ length: 5 }).map((_, si) => {
                            const filled = si < testimonial.rating
                            return (
                              <Star
                                key={si}
                                className="h-4 w-4"
                                style={{
                                  color: filled ? '#f0c878' : 'rgba(168,162,158,0.3)',
                                  fill: filled ? '#f0c878' : 'transparent',
                                }}
                              />
                            )
                          })}
                        </div>

                        {/* Testimonial text — bright cream, readable */}
                        <p
                          className="relative z-10 leading-relaxed text-base lg:text-lg"
                          style={{ color: '#f5e6c8' }}
                        >
                          &ldquo;{testimonial.content}&rdquo;
                        </p>

                        {/* Author */}
                        <div
                          className="mt-6 pt-5 flex items-center gap-3 relative z-10"
                          style={{ borderTop: '1px solid rgba(212,160,86,0.22)' }}
                        >
                          <div
                            className="h-12 w-12 rounded-full flex items-center justify-center font-display font-bold text-lg shrink-0"
                            style={{
                              background: 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)',
                              color: '#1a1208',
                              boxShadow: '0 4px 14px rgba(212,160,86,0.4)',
                            }}
                          >
                            {testimonial.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p
                              className="font-display font-bold text-base"
                              style={{ color: '#ffffff' }}
                            >
                              {testimonial.name}
                            </p>
                            {testimonial.role && (
                              <p className="text-xs tracking-wide" style={{ color: '#f0c878' }}>
                                {testimonial.role}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Navigation arrows — gold-bordered glass circles */}
          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label="Previous testimonial"
            className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center transition-all hover:scale-110"
            style={{
              height: '44px',
              width: '44px',
              background: 'rgba(13,11,9,0.8)',
              border: '1px solid rgba(212,160,86,0.45)',
              backdropFilter: 'blur(12px)',
              borderRadius: '9999px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
          >
            <ChevronLeft className="h-5 w-5" style={{ color: '#f0c878' }} />
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label="Next testimonial"
            className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center transition-all hover:scale-110"
            style={{
              height: '44px',
              width: '44px',
              background: 'rgba(13,11,9,0.8)',
              border: '1px solid rgba(212,160,86,0.45)',
              backdropFilter: 'blur(12px)',
              borderRadius: '9999px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
          >
            <ChevronRight className="h-5 w-5" style={{ color: '#f0c878' }} />
          </button>

          {/* Dots indicator (gold gradient active) + auto-play progress bar.
              The active dot has an animated fill that drains over the 5s
              auto-play interval, resetting on manual navigation or pause. */}
          <div className="flex justify-center gap-2.5 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="relative rounded-full transition-all overflow-hidden"
                style={
                  i === active
                    ? {
                        width: '2.75rem',
                        height: '0.625rem',
                        background: 'rgba(168,162,158,0.3)',
                      }
                    : {
                        width: '0.625rem',
                        height: '0.625rem',
                        background: 'rgba(168,162,158,0.4)',
                      }
                }
              >
                {/* Active dot fill — gold gradient, with progress drain */}
                {i === active && (
                  <>
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: 'linear-gradient(to right, #f0c878, #d4a056)',
                        boxShadow: '0 0 12px rgba(212,160,86,0.55)',
                      }}
                    />
                    {/* Progress drain overlay — shrinks from right to left
                        over the 5s auto-play interval. Pauses when hovered. */}
                    {!paused && (
                      <motion.span
                        key={`progress-${active}`}
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: 'rgba(168,162,158,0.3)',
                          transformOrigin: 'right center',
                        }}
                        initial={{ scaleX: 1 }}
                        animate={{ scaleX: 0 }}
                        transition={{
                          duration: 5,
                          ease: 'linear',
                        }}
                      />
                    )}
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Leave a Review CTA — gold gradient background with dark text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-sm mb-4" style={{ color: '#a8a29e' }}>
            {t.testimonials.leaveReviewPrompt}
          </p>
          <button
            type="button"
            onClick={onLeaveReview}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
              color: '#1a1208',
              boxShadow:
                '0 8px 24px rgba(212,160,86,0.45), inset 0 1px 0 rgba(255,232,180,0.35)',
              border: '1px solid rgba(255,232,180,0.3)',
            }}
          >
            <MessageSquarePlus className="h-5 w-5" />
            {t.testimonials.leaveReview}
          </button>
        </motion.div>
      </div>
    </section>
  )
}
