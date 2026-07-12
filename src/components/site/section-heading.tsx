'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      )}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className={cn(
            'inline-flex items-center gap-2 mb-4',
            align === 'center' && 'justify-center'
          )}
        >
          <span className="h-px w-8 bg-bronze/60" />
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-bronze">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-bronze/60" />
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={cn(
          'font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight',
          light ? 'text-stone-100' : 'text-charcoal'
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={cn(
            'mt-4 text-base sm:text-lg leading-relaxed',
            light ? 'text-stone-400' : 'text-stone-600'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
