'use client'

import { useEffect, useState } from 'react'

/**
 * A subtle bronze glow that follows the cursor on desktop devices.
 * Adds a premium, interactive feel. Hidden on touch devices.
 */
export function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse)
    if (!window.matchMedia('(pointer: fine)').matches) return

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="pointer-events-none fixed z-[55] h-[300px] w-[300px] rounded-full opacity-40 mix-blend-screen transition-opacity duration-500"
      style={{
        left: pos.x - 150,
        top: pos.y - 150,
        background:
          'radial-gradient(circle, oklch(0.72 0.09 75 / 0.12), transparent 60%)',
      }}
    />
  )
}
