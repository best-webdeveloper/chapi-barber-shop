'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  X,
  Phone,
  ArrowUp,
  Send,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface FloatingActionButtonProps {
  phone: string
}

/**
 * A SINGLE floating action button that replaces all the overlapping widgets.
 * Tapping it expands a radial menu with: Telegram, Call, Back-to-top.
 * No greeting bubbles. No overlapping content. Clean.
 */
export function FloatingActionButton({ phone }: FloatingActionButtonProps) {
  const [open, setOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  // Show back-to-top after scrolling
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Telegram share link — opens a chat with the shop's Telegram handle if
  // available, otherwise falls back to the Telegram share URL with a
  // pre-filled booking message. The handle is read from the shopTelegram
  // setting (passed through as the `phone`-adjacent prop is not ideal, so we
  // derive a telegram link from the phone digits when no handle exists).
  const telegramMessage = encodeURIComponent(
    "Hi Chapi Barber Shop! I'd like to book an appointment."
  )
  // Use t.me/share/url with the message — works without needing a specific
  // bot/handle and opens Telegram's share sheet.
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent('https://chapibarber.shop')}&text=${telegramMessage}`

  const actions = [
    {
      icon: Send,
      label: 'Telegram',
      color: 'bg-[#229ED9]',
      href: telegramHref,
      external: true,
    },
    {
      icon: Phone,
      label: 'Call',
      color: 'bg-blue-500',
      href: `tel:${phone}`,
    },
    {
      icon: ArrowUp,
      label: 'Top',
      color: 'bg-stone-600',
      onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
      show: showScrollTop,
    },
  ].filter((a) => a.show !== false)

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-50">
      {/* Expanded menu items — rendered directly (no AnimatePresence) to
          guarantee all items appear. Each item fades/scales in via CSS. */}
      {open &&
        actions.map((action, i) => {
          const Icon = action.icon
          return (
            <div
              key={action.label}
              className="absolute right-0 animate-in fade-in zoom-in duration-200"
              style={{ bottom: `${64 + i * 56}px`, animationDelay: `${i * 50}ms` }}
            >
              {action.href ? (
                <a
                  href={action.href}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-2"
                >
                  <span className="px-3 py-1.5 rounded-lg glass-dark border border-white/15 text-xs font-medium text-stone-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {action.label}
                  </span>
                  <span className={cn('h-11 w-11 rounded-full flex items-center justify-center shadow-lg', action.color)}>
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                </a>
              ) : (
                <button
                  onClick={() => {
                    action.onClick?.()
                    setOpen(false)
                  }}
                  className="group flex items-center gap-2"
                >
                  <span className="px-3 py-1.5 rounded-lg glass-dark border border-white/15 text-xs font-medium text-stone-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {action.label}
                  </span>
                  <span className={cn('h-11 w-11 rounded-full flex items-center justify-center shadow-lg', action.color)}>
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                </button>
              )}
            </div>
          )
        })}

      {/* Main toggle button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((v) => !v)}
        className="relative h-14 w-14 rounded-full bg-gradient-to-br from-bronze to-bronze-dark flex items-center justify-center shadow-2xl shadow-bronze/40"
        aria-label="Quick actions"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="h-6 w-6 text-charcoal-deep" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <Plus className="h-6 w-6 text-charcoal-deep" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Notification dot */}
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-red-500 border-2 border-charcoal-deep" />
        )}
      </motion.button>
    </div>
  )
}
