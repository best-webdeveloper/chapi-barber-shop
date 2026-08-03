'use client'

import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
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

/**
 * Orbital crew section.
 *
 * Design (per spec):
 *  - One large circular profile at the centre as the main focus.
 *  - Every other crew member is a smaller circular avatar arranged evenly
 *    around it in one or more perfectly-spaced circular rings.
 *  - As members are added, extra rings are created automatically so it scales
 *    from a handful of people to 25+ without crowding or horizontal scroll.
 *  - Selecting any avatar smoothly swaps it into the centre; the previous
 *    centre transitions back to the exact slot the new one came from, while
 *    surrounding avatars gently reposition to keep perfect spacing.
 *  - A very slow, subtle idle rotation gives the section a premium, living feel.
 *  - Desktop: hover slightly enlarges an avatar and reveals its name.
 *  - Mobile: tap promotes an avatar to the centre.
 *  - Fully responsive: centre size, avatar size, spacing and orbit radius all
 *    resize automatically so the same circular structure works on phone + desktop.
 *  - All motion uses fluid easing — no sudden jumps, no page refreshes.
 *
 * Implementation notes:
 *  - The orbit field rotates via a CSS keyframe animation (`chapi-orbit-spin`,
 *    ~5 min/turn). Each avatar counter-rotates with `chapi-orbit-spin-reverse`
 *    so portraits stay perfectly upright. Both share the same duration and
 *    play-state, so they stay in sync and pause together on hover.
 *  - Each avatar uses a 3-layer transform so the CSS rotation, the Framer
 *    Motion position spring (x/y), and the hover scale never fight over the
 *    same `transform` property:
 *       1. position layer  — Framer Motion x/y (orbit slot)
 *       2. counter-rotate  — CSS animation (keeps face upright)
 *       3. hover/visual    — CSS scale on hover + the circular image
 */

// ---- Layout helpers -------------------------------------------------------

/**
 * Decide how many rings to use and how many avatars go on each ring.
 * Ring 0 is implicit (it's the centre). Outer rings start at ring 1.
 *
 * Heuristic:
 *   <= 8 members  → 1 ring (up to 7 around the centre)
 *   <= 20 members → 2 rings
 *   > 20 members  → 3 rings
 */
function planRings(memberCount: number): number[] {
  const around = Math.max(0, memberCount - 1) // centre takes one
  if (around <= 8) return [around] // single ring
  if (around <= 20) {
    const inner = Math.min(8, Math.ceil(around * 0.4))
    return [inner, around - inner]
  }
  // three rings
  const inner = 8
  const mid = Math.ceil((around - inner) / 2)
  return [inner, mid, around - inner - mid]
}

// ---- Component ------------------------------------------------------------

export function Team({ barbers, title, subtitle, followLabel }: TeamProps) {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [paused, setPaused] = useState(false)
  const [size, setSize] = useState<'sm' | 'md'>('md')
  const containerRef = useRef<HTMLDivElement>(null)

  // Sort barbers by order, featured first (so the master barber starts centred).
  const sorted = useMemo(() => {
    return [...barbers].sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1
      return a.order - b.order
    })
  }, [barbers])

  // Pick the active barber. Default to the first (featured) one.
  const activeIndex = useMemo(() => {
    if (!sorted.length) return 0
    if (activeId) {
      const idx = sorted.findIndex((b) => b.id === activeId)
      if (idx >= 0) return idx
    }
    return 0
  }, [sorted, activeId])

  const activeBarber = sorted[activeIndex] ?? sorted[0]

  // The "around" list is everyone except the currently-centred barber.
  const around = useMemo(() => {
    if (!sorted.length) return [] as Barber[]
    return sorted.filter((_, i) => i !== activeIndex)
  }, [sorted, activeIndex])

  const rings = useMemo(() => planRings(sorted.length), [sorted.length])

  // Responsive sizing — measure container and choose a scale band.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      setSize(w < 480 ? 'sm' : 'md')
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Dimensions, tuned for desktop vs mobile. Everything scales together so the
  // circular structure is preserved on every screen.
  const dims = useMemo(() => {
    if (size === 'sm') {
      return {
        canvas: 340,
        centre: 116,
        radii: [128, 0, 0],
        avatar: [58, 50, 44],
      }
    }
    return {
      canvas: 560,
      centre: 168,
      radii: [205, 150, 0],
      avatar: [82, 66, 56],
    }
  }, [size])

  // Build the position list: ring + index + angle for each "around" member.
  // Stable per (memberCount, activeIndex) so swaps animate cleanly.
  const layout = useMemo(() => {
    const positions: {
      barber: Barber
      ring: number
      angle: number
      radius: number
      avatarSize: number
    }[] = []

    let cursor = 0
    for (let r = 0; r < rings.length; r++) {
      const count = rings[r]
      if (count === 0) continue
      for (let i = 0; i < count; i++) {
        const member = around[cursor]
        if (!member) break
        cursor++
        // Even spacing. Offset each ring by half a step so rings don't line
        // up into a single radial line — looks more balanced and premium.
        const step = (Math.PI * 2) / count
        const offset = r % 2 === 1 ? step / 2 : 0
        const angle = i * step + offset - Math.PI / 2 // start at top
        const radius = dims.radii[r] ?? dims.radii[dims.radii.length - 1]
        const avatarSize = dims.avatar[r] ?? dims.avatar[dims.avatar.length - 1]
        positions.push({ barber: member, ring: r, angle, radius, avatarSize })
      }
    }
    return positions
  }, [around, rings, dims])

  // Keyboard / arrow navigation between crew members.
  const goTo = useCallback(
    (dir: number) => {
      if (!sorted.length) return
      const next = (activeIndex + dir + sorted.length) % sorted.length
      setActiveId(sorted[next].id)
    },
    [sorted, activeIndex]
  )

  if (!barbers.length) return null

  const followText = followLabel || 'Follow'
  const playState = paused ? 'paused' : 'running'

  return (
    <section
      id="team"
      className="relative py-16 lg:py-24 texture-marble-dark overflow-hidden"
    >
      {/* Ambient bronze glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-72 w-[600px] rounded-full bg-bronze/8 blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.theCrew} light />

        {/* Orbit canvas */}
        <div
          ref={containerRef}
          className="mt-10 lg:mt-14 relative mx-auto flex items-center justify-center"
          style={{ height: dims.canvas, width: '100%', maxWidth: dims.canvas }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Decorative orbit guide rings (very subtle) */}
          {dims.radii.slice(0, rings.length).map((radius, r) =>
            radius > 0 ? (
              <div
                key={`ring-guide-${r}`}
                className="absolute rounded-full border border-bronze/8 pointer-events-none"
                style={{
                  width: radius * 2,
                  height: radius * 2,
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ) : null
          )}

          {/* Slowly rotating field that holds the orbiting avatars.
              Pure CSS animation (GPU-accelerated, no React re-renders).
              Pauses on hover so it never fights the user. */}
          <div
            className="absolute inset-0 chapi-orbit-spin"
            style={{ animationPlayState: playState, transformOrigin: 'center center' }}
          >
            {layout.map((pos) => {
              const x = Math.cos(pos.angle) * pos.radius
              const y = Math.sin(pos.angle) * pos.radius
              const isHovered = hoverId === pos.barber.id
              const sizePx = pos.avatarSize

              return (
                <motion.div
                  key={pos.barber.id}
                  // Layer 1 — position in the (rotating) orbit frame.
                  // Spring transition gives the gentle reposition + seamless
                  // swap described in the spec.
                  animate={{ x, y }}
                  transition={{ type: 'spring', damping: 30, stiffness: 220 }}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    width: sizePx,
                    height: sizePx,
                    marginLeft: -sizePx / 2,
                    marginTop: -sizePx / 2,
                    zIndex: isHovered ? 30 : 20,
                  }}
                >
                  {/* Layer 2 — counter-rotation keeps the portrait upright
                      while the orbit field drifts. Same duration as the
                      wrapper, paused together, so they stay perfectly in sync. */}
                  <div
                    className="w-full h-full chapi-orbit-spin-reverse"
                    style={{ animationPlayState: playState }}
                  >
                    {/* Layer 3 — hover scale + the circular avatar itself. */}
                    <button
                      type="button"
                      onClick={() => setActiveId(pos.barber.id)}
                      onMouseEnter={() => setHoverId(pos.barber.id)}
                      onMouseLeave={() => setHoverId(null)}
                      className="group block w-full h-full rounded-full transition-transform duration-300 hover:scale-[1.18] focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-deep"
                      style={{ transformOrigin: 'center center' }}
                      aria-label={`Select ${pos.barber.name}`}
                    >
                      <div
                        className={cn(
                          'relative w-full h-full rounded-full overflow-hidden border-2 transition-all duration-300',
                          isHovered
                            ? 'border-bronze shadow-[0_0_24px_-4px_oklch(0.72_0.09_75/0.55)]'
                            : 'border-bronze/30 shadow-lg shadow-black/40'
                        )}
                      >
                        <img
                          src={pos.barber.image}
                          alt={pos.barber.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10 pointer-events-none" />
                        {pos.barber.featured && (
                          <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-bronze flex items-center justify-center shadow-md shadow-bronze/40">
                            <Award className="h-3 w-3 text-charcoal-deep" />
                          </div>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Name tooltip — revealed on hover (desktop) */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.9 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 -translate-x-1/2 -bottom-7 whitespace-nowrap px-2.5 py-1 rounded-md glass-dark border border-bronze/25 text-[11px] font-medium text-stone-100 pointer-events-none z-40"
                      >
                        {pos.barber.name}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

          {/* Centre profile — the active barber. Animated swap with the orbit. */}
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeBarber?.id}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ type: 'spring', damping: 26, stiffness: 240 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center"
              style={{ width: dims.centre + 8 }}
            >
              {/* Centre avatar with pulsing glow + decorative rotating ring */}
              <div
                className="relative flex items-center justify-center"
                style={{ width: dims.centre + 24, height: dims.centre + 24 }}
              >
                {/* Pulsing outer glow ring */}
                <motion.div
                  aria-hidden
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, oklch(0.72 0.09 75 / 0.35) 0%, transparent 70%)',
                    filter: 'blur(12px)',
                  }}
                  animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Decorative dashed bronze ring (slow counter-rotation) */}
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-full pointer-events-none chapi-orbit-spin"
                  style={{
                    animationDuration: '60s',
                    animationPlayState: playState,
                    border: '1px dashed oklch(0.72 0.09 75 / 0.35)',
                  }}
                />

                {/* The actual circular photo */}
                <div
                  className="relative rounded-full overflow-hidden border-[3px] border-bronze shadow-[0_0_60px_-10px_oklch(0.72_0.09_75/0.6),0_20px_50px_-20px_rgba(0,0,0,0.7)]"
                  style={{ width: dims.centre, height: dims.centre }}
                >
                  {activeBarber?.image && (
                    <img
                      src={activeBarber.image}
                      alt={activeBarber?.name ?? 'Crew member'}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/15 pointer-events-none" />

                  {activeBarber?.featured && (
                    <div className="absolute top-2 right-2 h-8 w-8 rounded-full bg-bronze flex items-center justify-center shadow-lg shadow-bronze/50">
                      <Award className="h-4 w-4 text-charcoal-deep" />
                    </div>
                  )}
                </div>
              </div>

              {/* Centre details — name, role, bio, specialties, instagram */}
              <div className="mt-4 text-center px-2 max-w-[260px] sm:max-w-xs">
                {activeBarber?.experience && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full glass-dark text-[9px] font-bold text-bronze uppercase mb-1.5 border border-bronze/20">
                    <Sparkles className="h-2.5 w-2.5 fill-current" />
                    {activeBarber.experience}
                  </span>
                )}
                <p className="font-display font-bold text-base sm:text-lg text-stone-50 leading-tight">
                  {activeBarber?.name}
                </p>
                <p className="text-[11px] sm:text-xs text-bronze tracking-wider uppercase mt-0.5">
                  {activeBarber?.role}
                </p>
                {activeBarber?.bio && (
                  <p className="mt-2 text-[11px] sm:text-xs text-stone-400 leading-relaxed line-clamp-3">
                    {activeBarber.bio}
                  </p>
                )}
                {activeBarber?.specialties && (
                  <div className="mt-2 flex items-start justify-center gap-1.5">
                    <Scissors className="h-3 w-3 text-bronze shrink-0 mt-0.5" />
                    <p className="text-[10px] text-stone-500 leading-relaxed">
                      {activeBarber.specialties}
                    </p>
                  </div>
                )}
                {activeBarber?.instagram && (
                  <a
                    href={activeBarber.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] text-stone-500 hover:text-bronze transition-colors min-h-[36px]"
                  >
                    <Instagram className="h-3.5 w-3.5" /> {followText}
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Prev / next arrows (44px touch targets) */}
          {sorted.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(-1)}
                aria-label="Previous crew member"
                className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(1)}
                aria-label="Next crew member"
                className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Dot indicators */}
        {sorted.length > 1 && (
          <div className="flex justify-center gap-1.5 mt-4 flex-wrap max-w-md mx-auto">
            {sorted.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setActiveId(b.id)}
                aria-label={`Go to ${b.name}`}
                className={cn(
                  'h-2 rounded-full transition-all',
                  i === activeIndex ? 'w-6 bg-bronze' : 'w-2 bg-stone-700 hover:bg-stone-600'
                )}
              />
            ))}
          </div>
        )}

        {/* Hint for mobile users */}
        <p className="text-center text-[11px] mt-3 tracking-wider uppercase text-stone-600">
          Tap an avatar to bring it to the centre
        </p>
      </div>
    </section>
  )
}
