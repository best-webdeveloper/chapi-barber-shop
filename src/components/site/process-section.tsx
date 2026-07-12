'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Clock, Scissors, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { useLanguage } from '@/hooks/use-language'
import { cn } from '@/lib/utils'

interface ProcessSectionProps {
  title?: string
  subtitle?: string
  step1Title?: string
  step1Desc?: string
  step2Title?: string
  step2Desc?: string
  step3Title?: string
  step3Desc?: string
  step4Title?: string
  step4Desc?: string
}

export function ProcessSection({
  title,
  subtitle,
  step1Title,
  step1Desc,
  step2Title,
  step2Desc,
  step3Title,
  step3Desc,
  step4Title,
  step4Desc,
}: ProcessSectionProps) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)

  const steps = [
    { icon: Phone, number: '01', title: step1Title || t.process.step1Title, desc: step1Desc || t.process.step1Desc },
    { icon: Clock, number: '02', title: step2Title || t.process.step2Title, desc: step2Desc || t.process.step2Desc },
    { icon: Scissors, number: '03', title: step3Title || t.process.step3Title, desc: step3Desc || t.process.step3Desc },
    { icon: Sparkles, number: '04', title: step4Title || t.process.step4Title, desc: step4Desc || t.process.step4Desc },
  ]

  const goTo = useCallback((dir: number) => {
    setActive((prev) => {
      const next = prev + dir
      if (next < 0) return steps.length - 1
      if (next >= steps.length) return 0
      return next
    })
  }, [steps.length])

  return (
    <section className="relative py-16 lg:py-24 texture-marble-light overflow-hidden noise-overlay">
      <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-bronze/6 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-charcoal/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          title={title || 'The Chapi Experience'}
          subtitle={subtitle || 'Four simple steps to your best cut yet'}
          eyebrow={t.eyebrows.howItWorks}
        />

        {/* Mobile: horizontal carousel with peek */}
        <div className="mt-12 sm:hidden relative" style={{ perspective: '1000px' }}>
          <div className="relative h-[280px] flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {steps.map((step, i) => {
                const offset = i - active
                const normalizedOffset = ((offset + steps.length / 2) % steps.length) - Math.floor(steps.length / 2)
                const isCenter = normalizedOffset === 0
                const isVisible = Math.abs(normalizedOffset) <= 1
                if (!isVisible) return null
                const Icon = step.icon
                const xOffset = normalizedOffset === 0 ? 0 : normalizedOffset < 0 ? -1 : 1

                return (
                  <motion.div
                    key={i}
                    layout
                    initial={{ opacity: 0, scale: 0.8, x: xOffset * 160 }}
                    animate={{
                      opacity: isCenter ? 1 : 0.4,
                      scale: isCenter ? 1 : 0.8,
                      x: xOffset * 130,
                      zIndex: 10 - Math.abs(normalizedOffset),
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                    className="absolute w-[80%]"
                    onClick={() => !isCenter && setActive(i)}
                  >
                    <div className={cn(
                      'rounded-2xl bg-white/80 border p-5 card-premium text-center',
                      isCenter ? 'border-bronze/30' : 'border-stone-200/60'
                    )}>
                      <div className="relative inline-block mb-3">
                        <div className="h-14 w-14 rounded-full bg-white border-2 border-bronze/20 flex items-center justify-center">
                          <Icon className="h-6 w-6 text-charcoal" />
                        </div>
                        <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-charcoal text-bronze flex items-center justify-center text-[10px] font-bold border border-bronze/30">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-sm text-charcoal">{step.title}</h3>
                      <p className="mt-1.5 text-xs text-stone-600 leading-relaxed line-clamp-3">{step.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Mobile arrows */}
          <button onClick={() => goTo(-1)} className="absolute left-1 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => goTo(1)} className="absolute right-1 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200">
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-2">
            {steps.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-bronze' : 'w-2 bg-stone-400')} />
            ))}
          </div>
        </div>

        {/* Desktop: 4-column with connecting line */}
        <div className="mt-12 hidden sm:grid grid-cols-4 gap-4 max-w-5xl mx-auto relative">
          {/* Connecting line */}
          <div className="absolute top-7 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-transparent via-bronze/40 to-transparent pointer-events-none" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center relative"
              >
                <div className="relative inline-block mb-4">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="relative h-14 w-14 rounded-full bg-white border-2 border-bronze/20 flex items-center justify-center shadow-lg"
                  >
                    <Icon className="h-6 w-6 text-charcoal" />
                  </motion.div>
                  <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-charcoal text-bronze flex items-center justify-center text-[10px] font-bold border border-bronze/30">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-charcoal">{step.title}</h3>
                <p className="mt-1.5 text-xs text-stone-600 leading-relaxed max-w-[200px] mx-auto">{step.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
