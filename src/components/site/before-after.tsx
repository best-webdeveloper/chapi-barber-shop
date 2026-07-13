'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Sparkles, RotateCw } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import type { Transformation } from '@/lib/types'

interface BeforeAfterProps {
  title: string
  subtitle: string
  transformations: Transformation[]
}

export function BeforeAfter({ title, subtitle, transformations }: BeforeAfterProps) {
  const { t, locale } = useLanguage()
  const [active, setActive] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isScrollingRef = useRef(false)

  const scrollToIndex = useCallback(
    (index: number) => {
      const el = scrollRef.current
      if (!el) return
      const total = transformations.length
      const clamped = Math.max(0, Math.min(total - 1, index))
      const child = el.children[clamped] as HTMLElement | undefined
      if (!child) return
      isScrollingRef.current = true
      el.scrollTo({
        left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2,
        behavior: 'smooth',
      })
      setActive(clamped)
      window.setTimeout(() => {
        isScrollingRef.current = false
      }, 700)
    },
    [transformations.length],
  )

  const handleScroll = useCallback(() => {
    if (isScrollingRef.current) return
    const el = scrollRef.current
    if (!el) return
    const center = el.scrollLeft + el.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement
      const childCenter = c.offsetLeft + c.clientWidth / 2
      const dist = Math.abs(childCenter - center)
      if (dist < bestDist) {
        bestDist = dist
        best = i
      }
    })
    setActive(best)
  }, [])

  if (!transformations.length) return null

  const flipHint = locale === 'am' ? 'ለመገልበጥ ይንኩ' : 'Tap card to flip'
  const total = transformations.length

  return (
    <section
      id="before-after"
      className="relative py-24 lg:py-32 overflow-hidden noise-overlay"
      style={{ backgroundColor: '#0d0b09' }}
    >
      {/* Animated gold glow blobs */}
      <motion.div
        aria-hidden
        className="absolute top-1/4 left-1/4 h-[28rem] w-[28rem] rounded-full blur-[120px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, oklch(0.72 0.09 75 / 0.20), transparent 70%)',
        }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0], opacity: [0.6, 0.95, 0.6] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-1/4 right-1/4 h-[32rem] w-[32rem] rounded-full blur-[140px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, oklch(0.55 0.08 65 / 0.18), transparent 70%)',
        }}
        animate={{ x: [0, -50, 0], y: [0, 40, 0], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[24rem] w-[24rem] rounded-full blur-[100px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, oklch(0.82 0.07 75 / 0.12), transparent 70%)',
        }}
        animate={{ scale: [1, 1.18, 1], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Top hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bronze/40 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading — gold gradient title, cream subtitle */}
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-4 justify-center"
          >
            <span className="h-px w-8 bg-bronze/60" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-bronze">
              {t.eyebrows.transformations}
            </span>
            <span className="h-px w-8 bg-bronze/60" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-gradient-bronze"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg leading-relaxed text-stone-300"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="mt-16 relative">
          {/* Arrows (desktop) */}
          <button
            type="button"
            onClick={() => scrollToIndex(active - 1)}
            disabled={active === 0}
            aria-label="Previous transformation"
            className="hidden md:flex absolute left-1 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full text-bronze border border-bronze/40 hover:border-bronze hover:bg-bronze/15 disabled:opacity-25 disabled:cursor-not-allowed transition-all"
            style={{ background: 'rgba(13,11,9,0.7)', backdropFilter: 'blur(12px)' }}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(active + 1)}
            disabled={active === total - 1}
            aria-label="Next transformation"
            className="hidden md:flex absolute right-1 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full text-bronze border border-bronze/40 hover:border-bronze hover:bg-bronze/15 disabled:opacity-25 disabled:cursor-not-allowed transition-all"
            style={{ background: 'rgba(13,11,9,0.7)', backdropFilter: 'blur(12px)' }}
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Track */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-2 md:px-14 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {transformations.map((item, i) => (
              <div
                key={item.id}
                className="snap-center shrink-0 w-[85%] sm:w-[60%] lg:w-[40%] xl:w-[36%]"
              >
                <div
                  className={
                    i === active
                      ? 'opacity-100 scale-100'
                      : 'md:opacity-55 md:scale-[0.92]'
                  }
                  style={{
                    transition:
                      'transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.6s ease',
                  }}
                >
                  <FlipCard
                    item={item}
                    index={i}
                    beforeLabel={t.beforeAfter.before}
                    afterLabel={t.beforeAfter.after}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {transformations.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to transformation ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                className="relative h-2.5 rounded-full transition-all duration-300"
                style={{
                  width: i === active ? 36 : 10,
                  background:
                    i === active
                      ? 'linear-gradient(90deg, oklch(0.85 0.08 80), oklch(0.72 0.09 75))'
                      : 'oklch(0.5 0.02 60 / 0.4)',
                }}
              >
                <span className="sr-only">Transformation {i + 1}</span>
              </button>
            ))}
          </div>

          {/* Flip hint */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-center text-xs sm:text-sm text-stone-400 flex items-center justify-center gap-2"
          >
            <RotateCw className="h-3.5 w-3.5 text-bronze" />
            {flipHint}
            <RotateCw className="h-3.5 w-3.5 text-bronze scale-x-[-1]" />
          </motion.p>
        </div>
      </div>
    </section>
  )
}

interface FlipCardProps {
  item: Transformation
  index: number
  beforeLabel: string
  afterLabel: string
}

function FlipCard({ item, index, beforeLabel, afterLabel }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false)
  const [hasFlipped, setHasFlipped] = useState(false)

  const handleFlip = () => {
    setFlipped((f) => !f)
    setHasFlipped(true)
  }

  // Auto-flip — each card flips by itself on its own unique schedule and pattern.
  // Deterministic pseudo-random from the index so server & client agree (no hydration
  // mismatch) and each card behaves differently:
  //   - baseInterval: 2.5s–5s between flips
  //   - holdBefore: extra pause showing "before" (0–1.8s)
  //   - holdAfter: extra pause showing "after" (0.3–2.8s)
  //   - startDelay: each card starts its first flip at a different time (0–2.5s)
  //   - skipChance: some flips are skipped to create irregular rhythm
  useEffect(() => {
    const seed = (index + 1) * 9301 + 49297
    const rnd = (n: number) => Math.abs((Math.sin(seed * n) * 43758.5453) % 1)
    const baseInterval = 2500 + rnd(1) * 2500 // 2.5s–5s
    const holdBefore = rnd(2) * 1800 // 0–1.8s
    const holdAfter = 300 + rnd(3) * 2500 // 0.3s–2.8s
    const startDelay = rnd(4) * 2500 // 0–2.5s before first flip
    const skipChance = rnd(5) * 0.35 // 0–35% chance to skip a flip

    let flipCount = 0
    let timeoutId: ReturnType<typeof setTimeout>
    let cancelled = false

    const tick = () => {
      if (cancelled) return
      flipCount += 1
      // Occasionally skip a flip to break the rhythm — but never skip two in a row.
      const skipRoll = Math.abs((Math.sin(seed + flipCount * 5.3) * 43758.5453) % 1)
      if (skipRoll < skipChance && flipCount > 1) return
      setFlipped((f) => !f)
      setHasFlipped(true)
    }

    // Variable interval: alternates hold-before and hold-after durations so the
    // pattern itself is irregular, not just the timing.
    const scheduleNext = () => {
      if (cancelled) return
      const showingBefore = flipCount % 2 === 0
      const wait = baseInterval + (showingBefore ? holdBefore : holdAfter)
      timeoutId = setTimeout(() => {
        tick()
        scheduleNext()
      }, wait)
    }

    // Stagger the first flip per-card so they don't all flip simultaneously.
    timeoutId = setTimeout(() => {
      tick()
      scheduleNext()
    }, startDelay + baseInterval)

    return () => {
      cancelled = true
      clearTimeout(timeoutId)
    }
  }, [index])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.1, 0.4) }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label={`${item.label} — tap to flip between before and after`}
        aria-pressed={flipped}
        onClick={handleFlip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleFlip()
          }
        }}
        className="perspective-1000 cursor-pointer select-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0b09] rounded-2xl"
      >
        <motion.div
          className="relative aspect-[4/5]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{
            rotateY: flipped ? 180 : 0,
            // "Ready to flip" hint: gentle wiggle when not yet flipped by user
            ...( !hasFlipped ? {
              rotateY: [0, -8, 8, -5, 5, 0],
            } : {})
          }}
          transition={
            hasFlipped
              ? { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
              : {
                  rotateY: {
                    duration: 2.4,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: 'easeInOut',
                    times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                  },
                }
          }
        >
          <CardFace
            image={item.before}
            label={beforeLabel}
            caption={item.label}
            variant="before"
          />
          <CardFace
            image={item.after}
            label={afterLabel}
            caption={item.label}
            variant="after"
            isBack
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

interface CardFaceProps {
  image: string
  label: string
  caption: string
  variant: 'before' | 'after'
  isBack?: boolean
}

function CardFace({ image, label, caption, variant, isBack }: CardFaceProps) {
  const isAfter = variant === 'after'

  return (
    <div
      className="absolute inset-0 rounded-2xl p-[1.5px]"
      style={{
        transform: isBack ? 'rotateY(180deg)' : 'none',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        background:
          'linear-gradient(135deg, oklch(0.88 0.08 80) 0%, oklch(0.72 0.09 75) 30%, oklch(0.55 0.08 65) 65%, oklch(0.85 0.07 78) 100%)',
        boxShadow: isAfter
          ? '0 24px 60px -18px oklch(0.72 0.09 75 / 0.50), 0 0 36px -6px oklch(0.82 0.08 75 / 0.35)'
          : '0 24px 60px -22px rgba(0,0,0,0.75)',
      }}
    >
      <div className="relative h-full w-full rounded-2xl overflow-hidden bg-charcoal-deep">
        {/* Image */}
        <img
          src={image}
          alt={caption}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark vignette for legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,11,9,0.62) 0%, transparent 22%, transparent 55%, rgba(13,11,9,0.90) 100%)',
          }}
        />

        {/* After face: golden glow + animated shine sweep */}
        {isAfter && (
          <>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 80% 60% at 50% 45%, oklch(0.85 0.09 75 / 0.22), transparent 65%)',
                mixBlendMode: 'screen',
              }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(115deg, transparent 35%, oklch(0.97 0.08 80 / 0.40) 50%, transparent 65%)',
                mixBlendMode: 'overlay',
              }}
              animate={{ x: ['-130%', '130%'] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 1.8,
                ease: 'easeInOut',
              }}
            />
          </>
        )}

        {/* Top label pill */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase backdrop-blur-md border"
            style={{
              background: isAfter
                ? 'linear-gradient(135deg, oklch(0.9 0.09 80), oklch(0.72 0.09 75))'
                : 'rgba(13,11,9,0.65)',
              color: isAfter ? '#1a1410' : 'oklch(0.92 0.03 75)',
              borderColor: isAfter
                ? 'oklch(0.97 0.08 80 / 0.7)'
                : 'oklch(0.72 0.09 75 / 0.35)',
            }}
          >
            {isAfter && <Sparkles className="h-2.5 w-2.5" />}
            {label}
          </span>
        </div>

        {/* "Ready to flip" hint badge — top right, pulsing, always visible until first flip */}
        <motion.div
          aria-hidden
          className="absolute top-3 right-3 z-10"
          animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.12, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-full text-[8px] font-bold tracking-[0.15em] uppercase"
            style={{
              background: 'rgba(13,11,9,0.75)',
              border: '1px solid rgba(240,200,120,0.5)',
              color: '#f0c878',
              backdropFilter: 'blur(6px)',
            }}
          >
            <RotateCw className="h-2.5 w-2.5" />
            Flip
          </div>
        </motion.div>

        {/* Bottom caption */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="h-px w-6 bg-bronze/70" />
            <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-bronze">
              {isAfter ? 'The Result' : 'The Start'}
            </span>
          </div>
          <p className="font-display text-base sm:text-lg font-medium text-stone-50 leading-tight">
            {caption}
          </p>
        </div>

        {/* Hover sheen on inner border */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 0 1px oklch(0.85 0.08 75 / 0.5)',
          }}
        />
      </div>
    </div>
  )
}
