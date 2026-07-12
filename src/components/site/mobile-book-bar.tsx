'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Scissors, Phone } from 'lucide-react'

interface MobileBookBarProps {
  phone: string
  onBookClick: () => void
}

/**
 * A sticky bottom booking bar that appears on mobile devices after scrolling.
 * Provides quick access to Book Now and Call actions.
 */
export function MobileBookBar({ phone, onBookClick }: MobileBookBarProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling past hero (approx 80% of viewport)
      setShow(window.scrollY > window.innerHeight * 0.6)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          className="fixed bottom-0 left-0 right-0 z-40 sm:hidden"
        >
          {/* Gradient backdrop blur */}
          <div className="glass-dark border-t border-bronze/25 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center gap-3">
              {/* Call button */}
              <a
                href={`tel:${phone}`}
                className="h-12 w-12 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-bronze shrink-0 active:scale-95 transition-transform"
                aria-label="Call"
              >
                <Phone className="h-5 w-5" />
              </a>

              {/* Book Now button */}
              <button
                onClick={onBookClick}
                className="flex-1 h-12 rounded-xl bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
              >
                <Scissors className="h-4 w-4" />
                Book Your Cut
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
