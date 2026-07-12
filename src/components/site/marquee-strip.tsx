'use client'

import { motion } from 'framer-motion'
import { Scissors, Star, Sparkles, Crown, Zap, Award } from 'lucide-react'

interface MarqueeStripProps {
  items?: string[]
  variant?: 'bronze' | 'dark'
}

const defaultItems = [
  'Premium Cuts',
  'Celebrity Grade',
  'VIP Experience',
  'Always Fun',
  'Always Happy',
  'Master Craftsmanship',
  "Hawassa's Finest",
]

const icons = [Scissors, Star, Sparkles, Crown, Zap, Award, Scissors]

/**
 * A 3D barber-pole style marquee strip with insane coloring and depth.
 * Two counter-rotating layers + diagonal gradient sheen.
 */
export function MarqueeStrip({
  items = defaultItems,
  variant = 'bronze',
}: MarqueeStripProps) {
  const doubled = [...items, ...items, ...items, ...items]

  const isBronze = variant === 'bronze'

  return (
    <div
      className="relative overflow-hidden py-5"
      style={{
        background: isBronze
          ? 'linear-gradient(110deg, #b8843a 0%, #d4a056 20%, #f0c878 40%, #e8c878 60%, #c8924a 80%, #b8843a 100%)'
          : 'linear-gradient(110deg, #0d0b09 0%, #1a1208 25%, #221a0e 50%, #1a1208 75%, #0d0b09 100%)',
        boxShadow: isBronze
          ? '0 8px 30px rgba(212,160,86,0.35), inset 0 1px 0 rgba(255,232,180,0.4), inset 0 -1px 0 rgba(0,0,0,0.25)'
          : '0 8px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(212,160,86,0.25)',
        borderBottom: isBronze ? '1px solid rgba(0,0,0,0.2)' : '1px solid rgba(212,160,86,0.3)',
        borderTop: isBronze ? '1px solid rgba(255,232,180,0.3)' : '1px solid rgba(212,160,86,0.3)',
        transform: 'perspective(800px) rotateX(2deg)',
      }}
    >
      {/* Diagonal moving sheen overlay */}
      <motion.div
        animate={{ x: ['-30%', '130%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="absolute top-0 bottom-0 w-[200px] pointer-events-none z-[2]"
        style={{
          background: isBronze
            ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(240,200,120,0.18), transparent)',
          filter: 'blur(8px)',
          transform: 'skewX(-20deg)',
        }}
      />

      {/* Edge fades */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-[3] pointer-events-none"
        style={{
          background: isBronze
            ? 'linear-gradient(to right, #b8843a, transparent)'
            : 'linear-gradient(to right, #0d0b09, transparent)',
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-[3] pointer-events-none"
        style={{
          background: isBronze
            ? 'linear-gradient(to left, #b8843a, transparent)'
            : 'linear-gradient(to left, #0d0b09, transparent)',
        }}
      />

      {/* Main marquee track */}
      <div className="flex w-max animate-marquee relative z-[1]">
        {doubled.map((item, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div key={i} className="flex items-center gap-3 px-6 shrink-0">
              <motion.span
                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: (i % 7) * 0.2 }}
                className="flex items-center justify-center"
                style={{
                  color: isBronze ? '#1a1208' : '#f0c878',
                  filter: isBronze ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' : 'drop-shadow(0 0 6px rgba(240,200,120,0.5))',
                }}
              >
                <Icon className="h-4 w-4" />
              </motion.span>
              <span
                className="font-display font-bold text-sm sm:text-base tracking-[0.18em] uppercase whitespace-nowrap"
                style={{
                  color: isBronze ? '#1a1208' : '#f0d090',
                  textShadow: isBronze
                    ? '0 1px 2px rgba(255,232,180,0.4)'
                    : '0 0 12px rgba(212,160,86,0.4), 0 1px 2px rgba(0,0,0,0.5)',
                }}
              >
                {item}
              </span>
              <span
                className="text-2xl leading-none"
                style={{
                  color: isBronze ? 'rgba(26,18,8,0.35)' : 'rgba(240,200,120,0.5)',
                }}
              >
                ✦
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
