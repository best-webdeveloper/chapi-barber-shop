'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Users, Star, Heart, Scissors, TrendingUp, Trophy, Zap } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { AnimatedCounter } from './animated-counter'
import { useLanguage } from '@/hooks/use-language'
import type { Achievement } from '@/lib/types'
import { cn } from '@/lib/utils'

interface AchievementsProps {
  achievements: Achievement[]
  title?: string
  subtitle?: string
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

const iconMap: Record<string, typeof Award> = {
  award: Award,
  users: Users,
  star: Star,
  heart: Heart,
  scissors: Scissors,
  trending: TrendingUp,
  trophy: Trophy,
  zap: Zap,
}

export function Achievements({ achievements, title, subtitle }: AchievementsProps) {
  const { t } = useLanguage()
  const [flipped, setFlipped] = useState<number | null>(null)

  // Use DB achievements if available, otherwise fall back to stats
  const items = achievements.length > 0 ? achievements : []

  if (!items.length) return null

  return (
    <section className="relative py-20 lg:py-28 texture-marble-dark overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[800px] rounded-full bg-bronze/8 blur-[140px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bronze/50 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          title={title || t.achievements.title}
          subtitle={subtitle || t.achievements.subtitle}
          eyebrow={t.eyebrows.achievements}
          light
        />

        {/* 3D Flip Cards Grid */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto" style={{ perspective: '1000px' }}>
          {items.map((item, i) => {
            const Icon = iconMap[item.icon] || Award
            const isFlipped = flipped === i

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative h-48 lg:h-56 cursor-pointer"
                style={{ transformStyle: 'preserve-3d' }}
                onClick={() => setFlipped(isFlipped ? null : i)}
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front */}
                  <div
                    className="absolute inset-0 rounded-3xl glass-dark border border-white/10 card-premium-dark flex flex-col items-center justify-center p-4 overflow-hidden"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {/* Gradient accent */}
                    <div className="absolute inset-0 bg-gradient-to-br from-bronze/10 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
                    {/* Decorative number */}
                    <span className="absolute top-3 right-4 font-display text-4xl font-black text-white/5">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      className="h-12 w-12 rounded-2xl bg-bronze/15 border border-bronze/30 flex items-center justify-center mb-3"
                    >
                      <Icon className="h-6 w-6 text-bronze" />
                    </motion.div>

                    <div className="font-display text-3xl lg:text-4xl font-black text-gradient-bronze leading-none">
                      <AnimatedCounter value={item.value} />
                    </div>
                    <div className="mt-1.5 text-[10px] lg:text-xs text-stone-400 font-medium tracking-wider uppercase text-center">
                      {item.title}
                    </div>
                    <div className="mt-2 text-[9px] text-bronze/60 flex items-center gap-1">
                      <Zap className="h-2.5 w-2.5" />
                      Tap to flip
                    </div>
                  </div>

                  {/* Back */}
                  <div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-br from-bronze/20 via-charcoal to-charcoal-deep border border-bronze/30 card-premium-dark flex flex-col items-center justify-center p-5 text-center overflow-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div className="h-10 w-10 rounded-xl bg-bronze flex items-center justify-center mb-3">
                      <Icon className="h-5 w-5 text-charcoal-deep" />
                    </div>
                    <p className="font-display font-bold text-sm text-stone-50 mb-2">{item.title}</p>
                    <p className="text-[11px] text-stone-300 leading-relaxed line-clamp-5">
                      {item.description}
                    </p>
                    <div className="mt-3 text-[9px] text-bronze/60 flex items-center gap-1">
                      <Zap className="h-2.5 w-2.5" />
                      Tap to flip back
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
