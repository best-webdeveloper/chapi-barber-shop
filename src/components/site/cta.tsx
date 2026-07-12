'use client'

import { motion } from 'framer-motion'
import { Scissors, Phone, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/hooks/use-language'

interface CTAProps {
  title: string
  subtitle: string
  buttonText?: string
  phone: string
  onBookClick: () => void
}

export function CTA({ title, subtitle, buttonText, phone, onBookClick }: CTAProps) {
  const { t } = useLanguage()
  return (
    <section className="relative py-20 lg:py-28 texture-metal overflow-hidden">
      {/* Animated bronze glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full bg-bronze/15 blur-[120px] pointer-events-none"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Decorative scissors */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex h-16 w-16 rounded-2xl bg-bronze/15 border border-bronze/30 items-center justify-center mb-6"
          >
            <Scissors className="h-8 w-8 text-bronze" />
          </motion.div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-stone-50 leading-tight">
            {title}
          </h2>
          <p className="mt-4 text-lg text-stone-400 max-w-2xl mx-auto">
            {subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={onBookClick}
              size="lg"
              className="bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold text-base px-8 py-6 shadow-2xl shadow-bronze/30 hover:shadow-bronze/50 transition-all hover:scale-105"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              {buttonText || t.cta.bookAppointment}
            </Button>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-6 rounded-md border border-white/20 text-stone-100 hover:bg-white/5 hover:border-bronze/40 transition-all font-medium"
            >
              <Phone className="h-5 w-5 text-bronze" />
              {phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
