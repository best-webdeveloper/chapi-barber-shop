'use client'

import { useState, useEffect, useRef } from 'react'

interface AnimatedCounterProps {
  value: string
  duration?: number
  className?: string
}

/**
 * Animates a numeric/suffixed value from 0 to target when scrolled into view.
 * Handles values like "12K+", "4.9", "8", "50+".
 */
export function AnimatedCounter({ value, duration = 1800, className }: AnimatedCounterProps) {
  const [display, setDisplay] = useState('0')
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true
          // Parse the numeric portion and suffix
          const match = value.match(/^([\d.]+)(.*)$/)
          if (!match) {
            setDisplay(value)
            return
          }
          const target = parseFloat(match[1])
          const suffix = match[2]
          const isDecimal = match[1].includes('.')
          const start = performance.now()

          const tick = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = target * eased
            setDisplay((isDecimal ? current.toFixed(1) : Math.round(current).toString()) + suffix)
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
