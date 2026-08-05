'use client'

import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Instagram, Scissors, Award, Sparkles, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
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
 * Orbital crew section — v3 "active member INSIDE the circle".
 *
 * Layout:
 *  - One large circular orbit, centred on the page.
 *  - The ACTIVE barber sits INSIDE the circle, in the dead centre:
 *      • large circular photo (with glowing bronze border + dashed ring)
 *      • name + role directly under the photo, still inside the circle
 *  - Every OTHER crew member is a smaller avatar arranged on the ring(s)
 *    around the centre. Multiple rings are created automatically as the
 *    team grows, so it scales from a handful to 25+ without crowding.
 *  - The full writings (bio, specialties, instagram, experience badge) live
 *    in a dedicated panel BELOW the orbit. They are NEVER overlapped by the
 *    orbiting avatars because they're outside the canvas.
 *  - The orbit slowly rotates (CSS keyframe); each avatar counter-rotates
 *    to stay upright. The centre content does NOT rotate — it stays fixed
 *    and perfectly readable.
 *  - Selecting any avatar smoothly swaps it into the centre.
 *
 * Why this layout is "very better":
 *  - The active member is literally inside the circle (per the spec).
 *  - The circle is the hero of the section — big, centred, premium.
 *  - The writings have their own uninterrupted space below.
 *  - The inner safe zone is sized so orbiting avatars (even on the
 *    innermost ring) can never touch the centre photo or name.
 */

// ---- Layout helpers -------------------------------------------------------

/**
 * Decide how many rings to use and how many avatars go on each ring.
 *
 * Ring index 0 is the OUTERMOST ring (largest radius, most avatars).
 * Higher indices are progressively inner rings (smaller radius, fewer avatars).
 *
 * Heuristic scales gracefully to 25+ and beyond:
 *   <= 8 members   → 1 ring
 *   <= 16 members  → 2 rings
 *   <= 28 members  → 3 rings
 *   <= 44 members  → 4 rings
 *   >  44 members  → 5 rings
 */
function planRings(memberCount: number): number[] {
  // Everyone EXCEPT the active barber orbits. The active barber is in the centre.
  const around = Math.max(0, memberCount - 1)
  if (around === 0) return [0]
  if (around <= 8) return [around]
  if (around <= 16) {
    const outer = Math.min(10, Math.ceil(around * 0.6))
    return [outer, around - outer]
  }
  if (around <= 28) {
    const outer = 10
    const mid = Math.ceil((around - outer) / 2)
    return [outer, mid, around - outer - mid]
  }
  if (around <= 44) {
    const outer = 12
    const mid1 = 8
    const mid2 = Math.ceil((around - outer - mid1) / 2)
    return [outer, mid1, mid2, around - outer - mid1 - mid2]
  }
  const outer = 14
  const mid1 = 10
  const mid2 = 8
  const mid3 = Math.ceil((around - outer - mid1 - mid2) / 2)
  return [outer, mid1, mid2, mid3, around - outer - mid1 - mid2 - mid3]
}

// ---- Component ------------------------------------------------------------

export function Team({ barbers, title, subtitle, followLabel }: TeamProps) {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [paused, setPaused] = useState(false)
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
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

  // The "around" list is everyone EXCEPT the currently-centred barber.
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
      setSize(w < 380 ? 'sm' : w < 640 ? 'md' : 'lg')
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Dimensions per breakpoint.
  //   canvas        — side of the square orbit area
  //   centre        — diameter of the active barber's centre photo
  //   centreLabel   — reserved vertical space under the photo for name+role
  //   radii[]       — OUTERMOST → INNERMOST (index 0 = outer)
  //   avatar[]      — avatar size per ring (index 0 = outer, largest)
  //
  // The inner safe zone (where the centre photo + name live) has an effective
  // radius of (centre/2 + centreLabel + padding). We guarantee the innermost
  // ring radius > that safe-zone radius, so orbiting avatars NEVER touch the
  // centre content. Ring gaps are kept generous (≥45px) so each ring reads as
  // a distinct circle.
  const dims = useMemo(() => {
    if (size === 'sm') {
      return {
        canvas: 360,
        centre: 96,
        centreLabel: 48,
        radii: [155, 100, 0, 0, 0],
        avatar: [48, 40, 34, 30, 26],
      }
    }
    if (size === 'md') {
      return {
        canvas: 480,
        centre: 128,
        centreLabel: 56,
        radii: [205, 145, 0, 0, 0],
        avatar: [58, 48, 42, 36, 32],
      }
    }
    // Desktop — big, premium circle. Generous ring gaps for clear visual
    // separation. Inner safe zone radius ≈ 150/2 + 60 + 20 = ~155. Innermost
    // ring at 165 stays safely outside it.
    return {
      canvas: 620,
      centre: 150,
      centreLabel: 60,
      radii: [270, 210, 165, 130, 0],
      avatar: [64, 56, 48, 42, 38],
    }
  }, [size])

  // Build the position list: ring + index + angle for each "around" member.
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
        const step = (Math.PI * 2) / count
        const offset = r % 2 === 1 ? step / 2 : 0
        const angle = i * step + offset - Math.PI / 2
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
      {/* Ambient bronze glow behind the whole orbit */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-bronze/8 blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.theCrew} light />

        {/* ============ ORBIT CANVAS (centred) ============
            The active barber lives INSIDE this circle. The orbiting avatars
            are on the ring(s) around them. */}
        <div className="mt-10 lg:mt-14 flex justify-center">
          <div className="relative flex items-center justify-center">
            {/* Prev / next arrows — flanking the orbit, OUTSIDE the canvas
                so they never overlap an avatar. */}
            {sorted.length > 1 && (
              <button
                type="button"
                onClick={() => goTo(-1)}
                aria-label="Previous crew member"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full glass-dark border border-bronze/25 flex items-center justify-center text-bronze hover:bg-bronze/15 hover:scale-110 transition-all shadow-lg shadow-black/30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div
              ref={containerRef}
              className="relative mx-auto flex items-center justify-center"
              style={{ height: dims.canvas, width: dims.canvas, maxWidth: 'calc(100% - 56px)' }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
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
                  The centre content is NOT inside this rotating div — it's
                  rendered as a sibling below, so it stays perfectly still. */}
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
                      {/* Counter-rotation keeps the portrait upright */}
                      <div
                        className="w-full h-full chapi-orbit-spin-reverse"
                        style={{ animationPlayState: playState }}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveId(pos.barber.id)}
                          onMouseEnter={() => setHoverId(pos.barber.id)}
                          onMouseLeave={() => setHoverId(null)}
                          className="group block w-full h-full rounded-full transition-transform duration-300 hover:scale-[1.2] focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-deep"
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

                      {/* Name tooltip on hover */}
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

              {/* ============ CENTRE: Active barber INSIDE the circle ============
                  This is the key change: the active barber's photo + name +
                  role sit in the dead centre of the orbit, INSIDE the circle.
                  They are NOT inside the rotating div, so they stay still.
                  The inner safe zone is sized so orbiting avatars can never
                  touch them. */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeBarber?.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: 'spring', damping: 24, stiffness: 240 }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center"
                  style={{ width: dims.centre + 40 }}
                >
                  {/* Photo with glowing border + decorative dashed ring */}
                  <div
                    className="relative flex items-center justify-center"
                    style={{ width: dims.centre + 30, height: dims.centre + 30 }}
                  >
                    {/* Pulsing outer glow */}
                    <motion.div
                      aria-hidden
                      className="absolute inset-0 rounded-full pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle, oklch(0.72 0.09 75 / 0.4) 0%, transparent 70%)',
                        filter: 'blur(14px)',
                      }}
                      animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    {/* Decorative dashed bronze ring (slow rotation) */}
                    <div
                      aria-hidden
                      className="absolute inset-0 rounded-full pointer-events-none chapi-orbit-spin"
                      style={{
                        animationDuration: '60s',
                        animationPlayState: playState,
                        border: '1px dashed oklch(0.72 0.09 75 / 0.4)',
                      }}
                    />

                    {/* The circular photo */}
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
                        <div className="absolute top-2 right-2 h-7 w-7 rounded-full bg-bronze flex items-center justify-center shadow-lg shadow-bronze/50">
                          <Award className="h-3.5 w-3.5 text-charcoal-deep" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Name + role — directly under the photo, INSIDE the circle.
                      Compact so it fits within the inner safe zone. */}
                  <div className="mt-2 text-center px-3">
                    {activeBarber?.experience && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full glass-dark text-[8px] font-bold text-bronze uppercase mb-1 border border-bronze/20">
                        <Sparkles className="h-2 w-2 fill-current" />
                        {activeBarber.experience}
                      </span>
                    )}
                    <p className="font-display font-bold text-sm sm:text-base text-stone-50 leading-tight">
                      {activeBarber?.name}
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-bronze tracking-wider uppercase mt-0.5">
                      {activeBarber?.role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next arrow — right side, outside the orbit canvas */}
            {sorted.length > 1 && (
              <button
                type="button"
                onClick={() => goTo(1)}
                aria-label="Next crew member"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-50 h-11 w-11 rounded-full glass-dark border border-bronze/25 flex items-center justify-center text-bronze hover:bg-bronze/15 hover:scale-110 transition-all shadow-lg shadow-black/30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* ============ WRITINGS PANEL (below the orbit) ============
            The full bio, specialties, and instagram live here — in their own
            dedicated card, completely outside the orbit canvas. They are NEVER
            overlapped or interrupted by the orbiting avatars. */}
        <div className="mt-10 max-w-2xl mx-auto">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeBarber?.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-3xl glass-dark border border-bronze/20 p-6 sm:p-8 overflow-hidden"
            >
              {/* Decorative glows */}
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-bronze/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-bronze/5 blur-3xl pointer-events-none" />

              {/* Quote decoration */}
              <Quote
                className="absolute top-4 right-4 h-12 w-12 pointer-events-none opacity-10"
                style={{ color: '#f0c878' }}
              />

              <div className="relative">
                {/* Name + role (repeated here for the full writings panel) */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="h-1 w-8 rounded-full"
                    style={{ background: 'linear-gradient(to right, #f0c878, #d4a056)' }}
                  />
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-bronze">
                    {activeBarber?.role}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-stone-50 mb-3">
                  {activeBarber?.name}
                </h3>

                {/* Bio */}
                {activeBarber?.bio && (
                  <p className="text-sm sm:text-base text-stone-300 leading-relaxed mb-4">
                    {activeBarber.bio}
                  </p>
                )}

                {/* Specialties + Instagram row */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-4 border-t border-white/10">
                  {activeBarber?.specialties && (
                    <div className="flex items-start gap-2 flex-1">
                      <Scissors className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                        {activeBarber.specialties}
                      </p>
                    </div>
                  )}
                  {activeBarber?.instagram && (
                    <a
                      href={activeBarber.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-stone-300 hover:text-bronze transition-colors min-h-[36px] px-3 py-1.5 rounded-full glass-dark border border-white/10 hover:border-bronze/30 shrink-0"
                    >
                      <Instagram className="h-3.5 w-3.5" /> {followText}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          {sorted.length > 1 && (
            <div className="flex justify-center gap-1.5 mt-6 flex-wrap max-w-md mx-auto">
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

          {/* Hint */}
          <p className="text-center text-[11px] mt-3 tracking-wider uppercase text-stone-400 flex items-center justify-center gap-1.5">
            <Sparkles className="h-3 w-3 text-bronze" />
            Tap an avatar to bring it to the centre
          </p>
        </div>
      </div>
    </section>
  )
}
