'use client'

import { useCallback, useMemo, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Scissors, ArrowRight, ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  ScissorsTool,
} from '@/components/site/barber-tools'

interface HeroProps {
  badge: string
  title: string
  subtitle: string
  description: string
  phone: string
  priceRange: string
  logo: string
  secondLogo?: string
  onBookClick: () => void
}

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  opacity: number
  hue: number
}

interface FloatingTool {
  id: string
  // position as % of hero
  top: string
  left: string
  size: number
  rot: number
  floatDur: number
  floatDelay: number
  drift: number
  depth: 'far' | 'mid' | 'near'
  color: string // neon glow color
  Component: React.ComponentType<{ size?: number }>
  hideOnMobile?: boolean
}

// Neon palette — lots of colors
const C = {
  silver: '#c3cad6',
  blue: '#5fd4ff',
  green: '#2ec963',
  red: '#ff5470',
  purple: '#9d7bff',
  gold: '#d4a056',
  goldBright: '#f0c878',
  goldDeep: '#b8843a',
  goldLight: '#fde8b8',
}

// Only ONE floating scissor — visible on ALL devices (phone + laptop).
// All other barber tools were removed per request.
const TOOLS: FloatingTool[] = [
  { id: 'scissors-1', top: '16%', left: '70%', size: 130, rot: 18, floatDur: 7, floatDelay: 0, drift: 14, depth: 'near', color: C.blue, Component: ScissorsTool },
]

export function Hero({
  badge,
  title,
  subtitle,
  description,
  phone: _phone,
  priceRange,
  logo,
  secondLogo,
  onBookClick,
}: HeroProps) {
  // Deterministic pseudo-random — identical on server & client (no hydration mismatch).
  const rand = useCallback((i: number, salt: number) => {
    const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
    return x - Math.floor(x)
  }, [])

  // Colorful neon particles (silver, blue, green, red, purple, gold)
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: 20 }).map((_, i) => {
        const hues = [210, 195, 140, 350, 265, 42] // silver-blue, cyan, green, red, purple, gold
        return {
          id: i,
          x: rand(i, 1) * 100,
          y: rand(i, 2) * 100,
          size: 1.5 + rand(i, 3) * 2.5,
          duration: 12 + rand(i, 4) * 12,
          delay: rand(i, 5) * 9,
          opacity: 0.2 + rand(i, 6) * 0.4,
          hue: hues[Math.floor(rand(i, 7) * hues.length)],
        }
      }),
    [rand]
  )

  // Master pointer / tilt value (−0.5 … 0.5). Fed by BOTH mouse (desktop) and
  // device orientation (phone). Drives every parallax layer below.
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 60, damping: 18 })
  const py = useSpring(rawY, { stiffness: 60, damping: 18 })

  const farX = useTransform(px, [-0.5, 0.5], [-26, 26])
  const farY = useTransform(py, [-0.5, 0.5], [-18, 18])
  const midX = useTransform(px, [-0.5, 0.5], [-40, 40])
  const midY = useTransform(py, [-0.5, 0.5], [-28, 28])
  const nearX = useTransform(px, [-0.5, 0.5], [18, -18])
  const nearY = useTransform(py, [-0.5, 0.5], [12, -12])
  const glowTX = useTransform(px, [-0.5, 0.5], [-50, 50])
  const glowTY = useTransform(py, [-0.5, 0.5], [-34, 34])

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5)
      rawY.set(e.clientY / window.innerHeight - 0.5)
    },
    [rawX, rawY]
  )

  // Device orientation (phone tilt)
  useEffect(() => {
    const onOrient = (e: DeviceOrientationEvent) => {
      const x = (e.gamma || 0) / 45
      const y = (e.beta || 0) / 90
      rawX.set(Math.max(-0.5, Math.min(0.5, x)))
      rawY.set(Math.max(-0.5, Math.min(0.5, y)))
    }
    window.addEventListener('deviceorientation', onOrient)
    return () => window.removeEventListener('deviceorientation', onOrient)
  }, [rawX, rawY])

  const { mainWord, restWords } = useMemo(() => {
    const words = title.split(' ').filter(Boolean)
    return {
      mainWord: words[0] || 'CHAPI',
      restWords: words.slice(1).join(' ') || 'BARBER SHOP',
    }
  }, [title])

  const scrollTo = (href: string, fallback?: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (fallback) document.querySelector(fallback)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const ease = [0.16, 1, 0.3, 1] as const

  const depthTransform = (depth: FloatingTool['depth']) => {
    if (depth === 'far') return { x: farX, y: farY }
    if (depth === 'mid') return { x: midX, y: midY }
    return { x: nearX, y: nearY }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center"
      onMouseMove={onMouseMove}
      style={{
        background:
          'radial-gradient(ellipse 70% 55% at 28% 30%, #15100b 0%, #0c0805 42%, #060403 78%, #030202 100%)',
      }}
    >
      {/* ================================================================ */}
      {/* LAYER 1 — Multi-color neon ambient glow (moves with tilt)        */}
      {/* ================================================================ */}
      <motion.div style={{ x: glowTX, y: glowTY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute rounded-full" style={{ top: '-6%', left: '-8%', width: '62vw', maxWidth: '680px', height: '62vw', maxHeight: '680px', background: 'radial-gradient(circle, rgba(212,160,86,0.20) 0%, rgba(184,132,58,0.07) 40%, transparent 70%)', filter: 'blur(56px)' }} />
        <div className="absolute rounded-full" style={{ bottom: '-8%', right: '2%', width: '40vw', maxWidth: '440px', height: '40vw', maxHeight: '440px', background: 'radial-gradient(circle, rgba(95,212,255,0.12) 0%, transparent 64%)', filter: 'blur(64px)' }} />
        <div className="absolute rounded-full" style={{ top: '38%', right: '20%', width: '30vw', maxWidth: '320px', height: '30vw', maxHeight: '320px', background: 'radial-gradient(circle, rgba(157,123,255,0.12) 0%, transparent 62%)', filter: 'blur(70px)' }} />
        <div className="absolute rounded-full" style={{ top: '60%', left: '8%', width: '26vw', maxWidth: '280px', height: '26vw', maxHeight: '280px', background: 'radial-gradient(circle, rgba(46,201,99,0.10) 0%, transparent 62%)', filter: 'blur(64px)' }} />
      </motion.div>

      {/* ================================================================ */}
      {/* LAYER 2 — Giant background logo emblem (second logo)             */}
      {/* ================================================================ */}
      {secondLogo && (
        <motion.div
          style={{ x: midX, y: midY }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <motion.img
            src={secondLogo}
            alt=""
            aria-hidden
            className="select-none"
            style={{
              width: 'min(88vw, 760px)',
              height: 'auto',
              objectFit: 'contain',
              filter: 'brightness(0.5) saturate(1.5) hue-rotate(-6deg)',
              maskImage: 'radial-gradient(ellipse 74% 74% at center, black 22%, rgba(0,0,0,0.4) 62%, transparent 92%)',
              WebkitMaskImage: 'radial-gradient(ellipse 74% 74% at center, black 22%, rgba(0,0,0,0.4) 62%, transparent 92%)',
              opacity: 0.2,
            }}
            animate={{ opacity: [0.15, 0.24, 0.15], scale: [1, 1.04, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Soft gold aura behind the emblem */}
          <motion.div
            animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 'min(72vw, 620px)',
              height: 'min(72vw, 620px)',
              background: 'radial-gradient(circle, rgba(212,160,86,0.18) 0%, rgba(184,132,58,0.06) 42%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />
        </motion.div>
      )}

      {/* ================================================================ */}
      {/* LAYER 3 — Colorful neon particles (far parallax)                 */}
      {/* ================================================================ */}
      <motion.div style={{ x: farX, y: farY }} className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: `hsl(${p.hue} 95% 65%)`,
              boxShadow: `0 0 ${p.size * 6}px hsl(${p.hue} 95% 65% / 0.85), 0 0 ${p.size * 12}px hsl(${p.hue} 95% 65% / 0.4)`,
            }}
            animate={{ y: [0, -42, 0], x: [0, p.id % 2 ? 16 : -16, 0], opacity: [0, p.opacity, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}
      </motion.div>

      {/* ================================================================ */}
      {/* LAYER 4 — Floating 3D scissor accent (near parallax)            */}
      {/* ================================================================ */}
      {TOOLS.map((tool) => {
        const { x, y } = depthTransform(tool.depth)
        const ToolComp = tool.Component
        return (
          <motion.div
            key={tool.id}
            style={{ x, y, position: 'absolute', top: tool.top, left: tool.left, zIndex: tool.depth === 'near' ? 8 : tool.depth === 'mid' ? 6 : 4 }}
            className={`pointer-events-none ${tool.hideOnMobile ? 'hidden lg:block' : 'block'}`}
          >
            <motion.div
              animate={{ y: [0, -tool.drift, 0], rotate: [tool.rot, tool.rot + 4, tool.rot] }}
              transition={{ duration: tool.floatDur, repeat: Infinity, delay: tool.floatDelay, ease: 'easeInOut' }}
              style={{ filter: `drop-shadow(0 14px 30px rgba(0,0,0,0.65)) drop-shadow(0 0 18px ${tool.color}99) drop-shadow(0 0 36px ${tool.color}55)` }}
            >
              <ToolComp size={tool.size} />
            </motion.div>
          </motion.div>
        )
      })}

      {/* ================================================================ */}
      {/* LAYER 5 — Neon grain texture                                     */}
      {/* ================================================================ */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' /%3E%3C/svg%3E\")" }} />

      {/* ================================================================ */}
      {/* CONTENT — full-width editorial text                              */}
      {/* ================================================================ */}
      <div className="relative z-10 w-full container mx-auto px-5 sm:px-10 lg:px-20 xl:px-28 py-28 sm:py-32 lg:py-40">
        <div className="max-w-3xl">

          {/* Brand mark — main logo + eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="flex items-center gap-4 sm:gap-5 mb-10 sm:mb-14 lg:mb-20"
          >
            <div className="relative shrink-0">
              <motion.div
                animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.08, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-1.5 rounded-full pointer-events-none"
                style={{ boxShadow: `0 0 18px 2px ${C.gold}, 0 0 34px 4px ${C.blue}66` }}
              />
              <div
                className="relative h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 rounded-full flex items-center justify-center overflow-hidden"
                style={{
                  background: 'radial-gradient(circle at 32% 26%, rgba(44,34,20,0.95), rgba(10,8,6,0.98))',
                  border: `1.5px solid ${C.goldBright}`,
                  boxShadow: `inset 0 1px 0 rgba(255,232,180,0.2), 0 8px 30px -8px rgba(0,0,0,0.8)`,
                }}
              >
                {logo ? (
                  <img src={logo} alt="CHAPI" className="w-[80%] h-[80%] object-contain" style={{ filter: `drop-shadow(0 3px 10px rgba(0,0,0,0.5)) drop-shadow(0 0 6px ${C.gold}80)` }} />
                ) : (
                  <span className="font-bebas" style={{ fontSize: '2.2rem', color: C.goldBright }}>C</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="block h-px w-7 sm:w-9" style={{ background: `linear-gradient(to right, ${C.gold}, transparent)` }} />
              <span className="font-cormorant italic text-xs sm:text-sm uppercase" style={{ letterSpacing: '0.42em', color: C.goldBright }}>
                {badge}
              </span>
            </div>
          </motion.div>

          {/* BARBER SHOP kicker */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="font-cormorant italic mb-4 sm:mb-5"
            style={{ fontSize: 'clamp(0.8rem, 2vw, 1.05rem)', letterSpacing: '0.5em', color: C.goldBright, textTransform: 'uppercase' }}
          >
            {restWords}
          </motion.p>

          {/* CHAPI — dominant focal point with neon glow */}
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(14px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.55, ease }}
            className="font-bebas block"
            style={{
              fontSize: 'clamp(4rem, 18vw, 13rem)',
              lineHeight: 0.82,
              letterSpacing: '0.02em',
              color: '#ffffff',
              textShadow: `0 4px 36px rgba(0,0,0,0.55), 0 0 26px ${C.gold}66, 0 0 60px ${C.purple}33`,
              margin: 0,
            }}
          >
            {mainWord}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
            className="font-cormorant italic mt-8 sm:mt-12 lg:mt-14"
            style={{ fontSize: 'clamp(1.2rem, 2.6vw, 1.85rem)', color: '#f0d090', letterSpacing: '0.015em', lineHeight: 1.4, maxWidth: '34ch' }}
          >
            {subtitle}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.98, ease }}
            className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base leading-relaxed"
            style={{ color: '#c4bcb4' }}
          >
            {description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease }}
            className="mt-10 sm:mt-14 lg:mt-16 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-7"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
              <Button
                onClick={onBookClick}
                size="lg"
                className="relative overflow-hidden w-full sm:w-auto font-semibold text-base px-9 py-6 tracking-wide group"
                style={{
                  background: `linear-gradient(135deg, ${C.goldLight} 0%, ${C.goldBright} 30%, ${C.gold} 60%, ${C.goldDeep} 100%)`,
                  color: '#1a1208',
                  boxShadow: `0 12px 40px -8px ${C.gold}88, 0 0 26px ${C.blue}44, 0 2px 10px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -1px 0 rgba(120,80,30,0.3)`,
                  border: `1px solid rgba(255,232,180,0.3)`,
                }}
              >
                <Scissors className="h-5 w-5 mr-2.5" />
                Book Your Cut
                <ArrowRight className="h-4 w-4 ml-2.5 transition-transform group-hover:translate-x-1" />
                <motion.span animate={{ x: ['-120%', '220%'] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }} className="absolute inset-0 pointer-events-none">
                  <span className="block h-full w-[30%]" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)' }} />
                </motion.span>
              </Button>
            </motion.div>

            <button
              onClick={() => scrollTo('#gallery', '#before-after')}
              className="group inline-flex items-center justify-center gap-2.5 px-2 py-2 text-sm tracking-[0.18em] uppercase transition-colors"
              style={{ color: '#a89e94' }}
            >
              <span className="relative">
                Explore Gallery
                <span className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-500" style={{ background: C.gold }} />
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" style={{ color: C.gold }} />
            </button>
          </motion.div>

          {/* Price detail */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-10 sm:mt-14 lg:mt-16 flex items-center gap-4"
          >
            <span className="block h-px w-10" style={{ background: `${C.gold}55` }} />
            <span className="font-cormorant italic text-xs sm:text-sm" style={{ color: '#8a7e6a', letterSpacing: '0.18em' }}>
              From {priceRange} · Hawassa, Ethiopia
            </span>
          </motion.div>
        </div>
      </div>

      {/* ================================================================ */}
      {/* Scroll cue                                                        */}
      {/* ================================================================ */}
      <motion.button
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-7 left-5 sm:left-10 lg:left-20 xl:left-28 z-10 flex items-center gap-3 group"
        aria-label="Scroll to about"
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center h-9 w-9 rounded-full"
          style={{ border: `1px solid ${C.gold}55`, background: 'rgba(10,8,6,0.5)', boxShadow: `0 0 12px ${C.gold}33` }}
        >
          <ArrowDown className="h-3.5 w-3.5" style={{ color: C.gold }} />
        </motion.span>
        <span className="font-cormorant italic text-[11px] tracking-[0.3em] uppercase transition-colors group-hover:text-bronze" style={{ color: '#8a7e6a' }}>
          Scroll
        </span>
      </motion.button>

      {/* Subtle vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(3,2,2,0.55) 100%)' }} />
    </section>
  )
}
