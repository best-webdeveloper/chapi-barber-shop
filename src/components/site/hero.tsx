'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Scissors, Star, MapPin, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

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
}

export function Hero({
  badge,
  title,
  subtitle,
  description,
  phone: _phone,
  priceRange,
  onBookClick,
  secondLogo,
}: HeroProps) {
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2.5,
      duration: 9 + Math.random() * 11,
      delay: Math.random() * 5,
      opacity: 0.15 + Math.random() * 0.4,
    }))
  )

  // Mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  const logoX = useTransform(smoothX, [-0.5, 0.5], [-24, 24])
  const logoY = useTransform(smoothY, [-0.5, 0.5], [-16, 16])
  const logoScale = useTransform(smoothY, [-0.5, 0.5], [1.04, 0.97])

  const cardsX = useTransform(smoothX, [-0.5, 0.5], [-10, 10])

  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      const x = (e.gamma || 0) / 45
      const y = (e.beta || 0) / 90
      mouseX.set(Math.max(-0.5, Math.min(0.5, x)))
      mouseY.set(Math.max(-0.5, Math.min(0.5, y)))
    }
    window.addEventListener('deviceorientation', handleOrientation)
    return () => window.removeEventListener('deviceorientation', handleOrientation)
  }, [mouseX, mouseY])

  const handleMouse = useCallback((e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth) - 0.5
    const y = (e.clientY / window.innerHeight) - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }, [mouseX, mouseY])

  const words = title.split(' ')
  const firstWord = words[0] || 'CHAPI'
  const secondWord = words[1] || 'BARBER'
  const thirdWord = words.slice(2).join(' ') || 'SHOP'

  const infoCards = [
    { icon: Star, label: badge, delay: 0.8 },
    { icon: Sparkles, label: '4.9 Rating', delay: 0.9 },
    { icon: Scissors, label: `From ${priceRange}`, delay: 1.0 },
    { icon: MapPin, label: 'Hawassa', delay: 1.1 },
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      onMouseMove={handleMouse}
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 50% 35%, #1c1610 0%, #120e0a 45%, #080604 100%)',
      }}
    >
      {/* ===== LAYER 1: Subtle grain/vignette base ===== */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background:
          'radial-gradient(ellipse at 22% 18%, rgba(212,160,86,0.10) 0%, transparent 42%), radial-gradient(ellipse at 78% 82%, rgba(184,132,58,0.08) 0%, transparent 48%)',
      }} />

      {/* ===== LAYER 2: Background logo — moved UP, slightly more visible but still subtle ===== */}
      {secondLogo && (
        <motion.div
          style={{ x: logoX, y: logoY, scale: logoScale }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-[1]"
        >
          {/* Soft amber aura behind the logo (circular, subtle) */}
          <motion.div
            animate={{ opacity: [0.22, 0.36, 0.22], scale: [1, 1.06, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-[58vw] max-w-[520px] aspect-square rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(212,160,86,0.16) 0%, rgba(184,132,58,0.06) 40%, transparent 70%)',
              filter: 'blur(24px)',
            }}
          />
          {/* The logo — moved up, slightly more visible but still subtle/elegant */}
          <motion.img
            src={secondLogo}
            alt=""
            className="relative w-[68vw] max-w-[520px] h-auto object-contain"
            style={{
              filter: 'brightness(0.68) contrast(1.18) saturate(0.92) drop-shadow(0 0 36px rgba(212,160,86,0.16))',
              maskImage: 'radial-gradient(ellipse 74% 74% at center, black 38%, rgba(0,0,0,0.35) 70%, transparent 92%)',
              WebkitMaskImage: 'radial-gradient(ellipse 74% 74% at center, black 38%, rgba(0,0,0,0.35) 70%, transparent 92%)',
              opacity: 0.32,
              transform: 'translateY(-6vh)',
            }}
            animate={{ opacity: [0.27, 0.36, 0.27] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      )}

      {/* ===== LAYER 3: Slow moving warm light beam ===== */}
      <motion.div
        animate={{ x: ['-20%', '120%'], opacity: [0, 0.35, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
        className="absolute top-0 bottom-0 w-[260px] pointer-events-none z-[2]"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(232,200,120,0.10), rgba(212,160,86,0.07), transparent)',
          filter: 'blur(50px)',
          transform: 'skewX(-18deg)',
        }}
      />

      {/* ===== LAYER 4: Floating golden particles ===== */}
      <div className="absolute inset-0 pointer-events-none z-[3]">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: '#e8c878',
              boxShadow: `0 0 ${p.size * 4}px rgba(232,200,120,0.7)`,
            }}
            animate={{
              y: [0, -36, 0],
              x: [0, p.id % 2 === 0 ? 12 : -12, 0],
              opacity: [0, p.opacity, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ===== LAYER 5: MAIN CONTENT ===== */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-20">
        <div className="max-w-5xl mx-auto text-center">

          {/* Badge — monoline elegant with decorative lines */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.3 }}
            className="inline-flex items-center gap-3 mb-10"
          >
            <motion.span
              animate={{ scaleX: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-px w-10"
              style={{ background: 'linear-gradient(to right, transparent, #d4a056)' }}
            />
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: '#f0c878' }} />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ backgroundColor: '#f0c878' }} />
            </span>
            <span className="text-monoline text-xs sm:text-sm uppercase" style={{ letterSpacing: '0.35em' }}>
              {badge}
            </span>
            <motion.span
              animate={{ scaleX: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="block h-px w-10"
              style={{ background: 'linear-gradient(to left, transparent, #d4a056)' }}
            />
          </motion.div>

          {/* TITLE — three lines, each a DIFFERENT unique font treatment */}
          <div className="relative">
            {/* Line 1: "CHAPI" — Bebas Neue condensed bold, bright white, oversized */}
            <motion.div
              initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                className="font-bebas block leading-[0.85] tracking-[0.06em]"
                style={{
                  fontSize: 'clamp(4.5rem, 18vw, 16rem)',
                  color: '#ffffff',
                  textShadow: '0 4px 40px rgba(0,0,0,0.7), 0 2px 10px rgba(0,0,0,0.5)',
                }}
              >
                {firstWord}
              </span>
            </motion.div>

            {/* Line 2: "BARBER" — line-art outlined (transparent fill, gold stroke) */}
            <motion.div
              initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative -mt-2 sm:-mt-4"
            >
              <span
                className="font-bebas block leading-[0.85] tracking-[0.08em] text-lineart"
                style={{
                  fontSize: 'clamp(4rem, 16vw, 14rem)',
                  WebkitTextStrokeWidth: '2px',
                }}
              >
                {secondWord}
              </span>
              {/* Shine sweep across the line-art word */}
              <motion.div
                className="absolute inset-0 pointer-events-none overflow-hidden"
              >
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2, repeatDelay: 2 }}
                  className="h-full w-[30%]"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(240,200,120,0.25), transparent)',
                    filter: 'blur(6px)',
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Line 3: "SHOP" — Cinzel luxury serif, gold gradient with ribbed carved effect */}
            <motion.div
              initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="relative -mt-1 sm:-mt-2"
            >
              <span
                className="font-cinzel font-black block leading-[0.9] tracking-[0.15em]"
                style={{
                  fontSize: 'clamp(2rem, 7vw, 6rem)',
                  background: 'linear-gradient(135deg, #fde8b8 0%, #f0c878 25%, #d4a056 55%, #e8c878 75%, #b8843a 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 3px 18px rgba(212,160,86,0.45)) drop-shadow(0 2px 6px rgba(0,0,0,0.4))',
                }}
              >
                {thirdWord}
              </span>
            </motion.div>
          </div>

          {/* Subtitle — Cormorant italic monoline, elegant */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-8 font-cormorant italic"
            style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.75rem)',
              color: '#f0d090',
              letterSpacing: '0.04em',
            }}
          >
            {subtitle}
          </motion.p>

          {/* Description — clean readable */}
          <motion.p
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 1.35 }}
            className="mt-5 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
            style={{ color: '#d6d3d1' }}
          >
            {description}
          </motion.p>

          {/* Info cards — minimal glass pills */}
          <motion.div
            style={{ x: cardsX }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {infoCards.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: card.delay, duration: 0.6 }}
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full"
                  style={{
                    background: 'rgba(212,160,86,0.10)',
                    border: '1px solid rgba(212,160,86,0.32)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: '#e8c878' }} />
                  <span className="text-xs font-medium whitespace-nowrap" style={{ color: '#f5e6c8' }}>{card.label}</span>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {/* Book button — luxury gold with ribbed edge feel */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button
                onClick={onBookClick}
                size="lg"
                className="relative overflow-hidden font-bold text-base px-9 py-6 tracking-wide group"
                style={{
                  background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 45%, #b8843a 100%)',
                  color: '#1a1208',
                  boxShadow: '0 10px 36px rgba(212,160,86,0.55), 0 2px 8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.35)',
                  border: '1px solid rgba(255,232,180,0.3)',
                }}
              >
                <Scissors className="h-5 w-5 mr-2" />
                Book Your Cut
                <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                {/* Shine sweep */}
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <div className="h-full w-[40%]" style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
                  }} />
                </motion.div>
              </Button>
            </motion.div>

            {/* View Our Work — line-art outlined elegant button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="font-cinzel font-semibold inline-flex items-center justify-center gap-2 px-9 py-6 rounded-md tracking-[0.15em] uppercase text-sm transition-all"
                style={{
                  background: 'rgba(212,160,86,0.06)',
                  border: '1px solid rgba(212,160,86,0.45)',
                  backdropFilter: 'blur(12px)',
                  color: '#f0d090',
                  boxShadow: 'inset 0 1px 0 rgba(255,232,180,0.1)',
                }}
              >
                View Our Work
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ===== LAYER 7: Scroll indicator — minimal rotating ring with scissors ===== */}
      <motion.button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="relative h-12 w-12 rounded-full flex items-center justify-center"
          style={{
            border: '1px solid rgba(212,160,86,0.4)',
            background: 'rgba(13,11,9,0.6)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <Scissors className="h-5 w-5" style={{ color: '#d4a056' }} />
        </motion.div>
        <motion.span
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="font-cormorant italic text-[11px] tracking-[0.3em] uppercase"
          style={{ color: '#a8a29e' }}
        >
          Scroll
        </motion.span>
      </motion.button>

      {/* ===== LAYER 8: Bottom fade ===== */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{
        background: 'linear-gradient(to top, #080604, transparent)',
      }} />

      {/* ===== LAYER 9: Vignette ===== */}
      <div className="absolute inset-0 pointer-events-none z-[5]" style={{
        background: 'radial-gradient(ellipse at center, transparent 35%, rgba(8,6,4,0.45) 100%)',
      }} />
    </section>
  )
}
