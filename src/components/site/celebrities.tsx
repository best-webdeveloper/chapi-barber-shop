'use client'

import { motion } from 'framer-motion'
import { Scissors, Quote } from 'lucide-react'
import { SectionHeading } from './section-heading'
import type { Celebrity } from '@/lib/types'

interface CelebritiesProps {
  celebrities: Celebrity[]
  title: string
  subtitle: string
}

export function Celebrities({ celebrities, title, subtitle }: CelebritiesProps) {
  // Duplicate for seamless marquee
  const marqueeItems = [...celebrities, ...celebrities]

  return (
    <section
      id="celebrities"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 30% 40%, #1a1208 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, #221a0e 0%, transparent 50%), linear-gradient(180deg, #0d0b09 0%, #14110d 100%)',
      }}
    >
      {/* Animated warm glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/3 h-[500px] w-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,160,86,0.12), transparent 70%)', filter: 'blur(70px)' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title={title} subtitle={subtitle} eyebrow="Star Clients" light />
      </div>

      {/* Marquee — faster animation */}
      <div className="mt-14 relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #0d0b09, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #0d0b09, transparent)' }} />

        <div className="flex gap-6 animate-marquee w-max">
          {marqueeItems.map((celeb, i) => (
            <motion.div
              key={`${celeb.id}-${i}`}
              whileHover={{ y: -8, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative w-[280px] sm:w-[320px] shrink-0"
            >
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  border: '1px solid rgba(212,160,86,0.25)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
                  background: '#1a1208',
                }}
              >
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={celeb.image}
                    alt={celeb.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0d0b09, rgba(13,11,9,0.2) 40%, transparent)' }} />

                  {/* Scissors badge (replaced Star) */}
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                    className="absolute top-4 right-4"
                  >
                    <div
                      className="h-11 w-11 rounded-full flex items-center justify-center"
                      style={{
                        background: 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)',
                        boxShadow: '0 4px 12px rgba(212,160,86,0.4)',
                      }}
                    >
                      <Scissors className="h-5 w-5" style={{ color: '#1a1208' }} />
                    </div>
                  </motion.div>

                  {/* Name plate */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-display text-xl font-bold" style={{ color: '#ffffff', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                      {celeb.name}
                    </p>
                    {celeb.role && (
                      <p className="text-xs font-semibold tracking-[0.2em] uppercase mt-1" style={{ color: '#f0c878' }}>
                        {celeb.role}
                      </p>
                    )}
                  </div>
                </div>

                {/* Quote accent */}
                <div className="p-5 flex items-start gap-3">
                  <Quote className="h-5 w-5 shrink-0 mt-0.5" style={{ color: '#d4a056' }} />
                  <p className="text-xs italic leading-relaxed" style={{ color: '#d6d3d1' }}>
                    A cut above the rest — Chapi delivers every time.
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
