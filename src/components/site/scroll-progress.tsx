'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * A premium bronze scroll progress bar fixed to the top of the viewport.
 * Reflects how far the user has scrolled through the page.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-bronze-dark via-bronze to-bronze-light shadow-[0_0_12px_oklch(0.72_0.09_75_/_0.6)]"
    />
  )
}
