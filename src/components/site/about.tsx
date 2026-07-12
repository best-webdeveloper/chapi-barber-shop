'use client'

import { motion } from 'framer-motion'
import { AnimatedCounter } from './animated-counter'
import { Instagram, Music2, Phone, Scissors, Award, Sparkles, Crown } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import type { Owner } from '@/lib/types'

interface AboutProps {
  owner: Owner | null
  aboutTitle: string
  aboutSubtitle: string
  stats: {
    clients: string
    clientsLabel: string
    years: string
    yearsLabel: string
    celebs: string
    celebsLabel: string
    rating: string
    ratingLabel: string
  }
}

export function About({ owner, aboutTitle, aboutSubtitle, stats }: AboutProps) {
  const { t: _t } = useLanguage()
  if (!owner) return null

  const statItems = [
    { value: stats.clients, label: stats.clientsLabel, icon: Sparkles, color: '#f0c878' },
    { value: stats.years, label: stats.yearsLabel, icon: Scissors, color: '#e8c878' },
    { value: stats.celebs, label: stats.celebsLabel, icon: Crown, color: '#f0d090' },
    { value: stats.rating, label: stats.ratingLabel, icon: Award, color: '#d4a056' },
  ]

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 20% 30%, #1a1208 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, #221a0e 0%, transparent 50%), linear-gradient(180deg, #0d0b09 0%, #14110d 100%)',
      }}
    >
      {/* Warm amber glow accents */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-0 h-[500px] w-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,160,86,0.14), transparent 70%)', filter: 'blur(60px)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,132,58,0.12), transparent 70%)', filter: 'blur(70px)' }}
      />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,86,0.6), transparent)' }} />

      {/* Floating decorative scissors */}
      <motion.div
        animate={{ rotate: 360, y: [0, -20, 0] }}
        transition={{ rotate: { duration: 30, repeat: Infinity, ease: 'linear' }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute top-[12%] right-[5%] hidden lg:block pointer-events-none"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-2xl" style={{ background: 'rgba(212,160,86,0.2)' }} />
          <div className="relative h-20 w-20 rounded-full flex items-center justify-center" style={{ background: 'rgba(13,11,9,0.6)', border: '2px solid rgba(212,160,86,0.3)', backdropFilter: 'blur(8px)' }}>
            <Scissors className="h-8 w-8" style={{ color: '#d4a056' }} />
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <span className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #d4a056)' }} />
          <Sparkles className="h-4 w-4" style={{ color: '#f0c878' }} />
          <span className="text-xs font-bold tracking-[0.3em] uppercase" style={{ color: '#f0c878' }}>
            {aboutSubtitle}
          </span>
          <span className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #d4a056)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-center mb-12"
          style={{
            background: 'linear-gradient(135deg, #fde8b8 0%, #f0c878 30%, #d4a056 60%, #e8c878 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 4px 16px rgba(212,160,86,0.3))',
          }}
        >
          {aboutTitle}
        </motion.h2>

        {/* Main layout: image LEFT, content RIGHT */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* LEFT: Owner image with 3D animated frame */}
          <motion.div
            initial={{ opacity: 0, x: -40, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-1 flex justify-center"
            style={{ perspective: '1000px' }}
          >
            <div className="relative w-[280px] sm:w-[340px] lg:w-[400px]" style={{ transformStyle: 'preserve-3d' }}>
              {/* Outer rotating dashed ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-8 rounded-full"
                style={{ border: '2px dashed rgba(212,160,86,0.35)' }}
              />
              {/* Mid rotating ring with gradient */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0%, rgba(240,200,120,0.25) 25%, transparent 50%, rgba(212,160,86,0.25) 75%, transparent 100%)',
                  maskImage: 'radial-gradient(circle, transparent 60%, black 62%, black 68%, transparent 70%)',
                  WebkitMaskImage: 'radial-gradient(circle, transparent 60%, black 62%, black 68%, transparent 70%)',
                }}
              />
              {/* Pulsing warm glow */}
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-6 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(212,160,86,0.3), transparent 70%)', filter: 'blur(25px)' }}
              />

              {/* Image container — rounded with gradient ring */}
              <div
                className="relative aspect-square rounded-[2rem] overflow-hidden"
                style={{
                  padding: '4px',
                  background: 'linear-gradient(135deg, #f0c878, #b8843a, #e8c878, #d4a056)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 8px 30px rgba(212,160,86,0.3)',
                }}
              >
                <div className="relative h-full w-full rounded-[1.75rem] overflow-hidden">
                  <img
                    src={owner.image}
                    alt={owner.name}
                    className="h-full w-full object-cover"
                  />
                  {/* Gradient overlay for depth */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(13,11,9,0.6) 100%)' }} />
                </div>
              </div>

              {/* Floating MASTER badge — top right, always fully visible (no rotateY to avoid edge-on clipping) */}
              <motion.div
                animate={{ y: [0, -10, 0], scale: [1, 1.06, 1] }}
                transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
                className="absolute -top-3 -right-3 lg:-top-4 lg:-right-4 z-20 h-16 w-16 lg:h-20 lg:w-20 rounded-full flex flex-col items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
                  border: '4px solid #1a1208',
                  boxShadow: '0 8px 24px rgba(212,160,86,0.5), inset 0 2px 4px rgba(255,232,180,0.4)',
                }}
              >
                <Scissors className="h-5 w-5 lg:h-6 lg:w-6 mb-0.5" style={{ color: '#1a1208' }} />
                <span className="text-[8px] lg:text-[9px] font-black tracking-wide" style={{ color: '#1a1208' }}>MASTER</span>
              </motion.div>

              {/* Floating experience badge — bottom left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-4 left-2 lg:left-4 px-4 py-2.5 rounded-2xl flex items-center gap-2"
                style={{
                  background: 'rgba(13,11,9,0.75)',
                  border: '1px solid rgba(212,160,86,0.4)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                }}
              >
                <Award className="h-4 w-4" style={{ color: '#f0c878' }} />
                <span className="text-xs font-bold" style={{ color: '#f5e6c8' }}>10+ Years</span>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Content */}
          <div className="order-2">
            {/* Name + title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-5"
            >
              <h3 className="font-display font-bold text-3xl sm:text-4xl" style={{ color: '#ffffff', textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
                {owner.name}
              </h3>
              <p className="text-sm font-bold tracking-[0.2em] uppercase mt-2 flex items-center gap-2" style={{ color: '#f0c878' }}>
                <span className="h-px w-6" style={{ background: '#d4a056' }} />
                {owner.title}
              </p>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg leading-relaxed mb-7"
              style={{ color: '#d6d3d1' }}
            >
              {owner.bio}
            </motion.p>

            {/* Social links — bold gold pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-2.5 mb-8"
            >
              {owner.tiktok && (
                <a
                  href={owner.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm min-h-[48px] transition-all hover:scale-105"
                  style={{
                    background: 'rgba(212,160,86,0.12)',
                    border: '1px solid rgba(212,160,86,0.4)',
                    color: '#f0d090',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Music2 className="h-4 w-4" />
                  TikTok
                </a>
              )}
              {owner.instagram && (
                <a
                  href={owner.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm min-h-[48px] transition-all hover:scale-105"
                  style={{
                    background: 'rgba(212,160,86,0.12)',
                    border: '1px solid rgba(212,160,86,0.4)',
                    color: '#f0d090',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
              )}
              {owner.phone && (
                <a
                  href={`tel:${owner.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm min-h-[48px] transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
                    color: '#1a1208',
                    boxShadow: '0 6px 20px rgba(212,160,86,0.4)',
                    border: '1px solid rgba(255,232,180,0.3)',
                  }}
                >
                  <Phone className="h-4 w-4" />
                  {owner.phone}
                </a>
              )}
            </motion.div>

            {/* Stats — 2x2 grid with 3D hover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {statItems.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1, type: 'spring', damping: 18 }}
                    whileHover={{ y: -6, scale: 1.05, rotateY: 8 }}
                    className="text-center p-4 rounded-2xl transition-all"
                    style={{
                      background: 'linear-gradient(135deg, rgba(212,160,86,0.10), rgba(13,11,9,0.6))',
                      border: '1px solid rgba(212,160,86,0.3)',
                      boxShadow: 'inset 0 1px 0 rgba(255,232,180,0.1), 0 4px 12px rgba(0,0,0,0.3)',
                    }}
                  >
                    <Icon className="h-6 w-6 mx-auto mb-2" style={{ color: stat.color }} />
                    <div className="font-display text-2xl sm:text-3xl font-black" style={{ color: '#fde8b8', textShadow: '0 2px 8px rgba(212,160,86,0.3)' }}>
                      <AnimatedCounter value={stat.value} />
                    </div>
                    <div className="mt-1 text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase" style={{ color: '#a8a29e' }}>
                      {stat.label}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
