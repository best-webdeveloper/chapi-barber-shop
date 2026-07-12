'use client'

import { motion } from 'framer-motion'

/**
 * A premium branded loading screen shown while site content loads.
 * Features an animated barber pole and the Chapi logo placeholder.
 */
export function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-charcoal-deep overflow-hidden relative">
      {/* Animated bronze glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-96 w-96 rounded-full bg-bronze/15 blur-[120px] pointer-events-none"
      />

      {/* Barber pole animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Spinning scissors ring */}
        <div className="relative h-20 w-20 mb-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-bronze/20 border-t-bronze"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ScissorsIcon className="h-8 w-8 text-bronze" />
            </motion.div>
          </div>
        </div>

        {/* Brand text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <p className="font-display font-black text-2xl text-stone-100 tracking-[0.2em]">
            CHAPI
          </p>
          <p className="text-xs text-bronze tracking-[0.4em] uppercase mt-1">
            Barber Shop
          </p>
        </motion.div>

        {/* Loading dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex gap-1.5"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
              className="h-2 w-2 rounded-full bg-bronze"
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom barber pole stripe */}
      <div className="absolute bottom-0 left-0 right-0 h-1 barber-pole opacity-50" />
    </div>
  )
}

function ScissorsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  )
}
