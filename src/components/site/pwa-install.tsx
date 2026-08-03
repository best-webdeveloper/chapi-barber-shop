'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Gift, Wifi, Download, Check, Share, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PWAInstallProps {
  logo: string
  siteName?: string
  pwaTagline?: string
  pwaFeature1?: string
  pwaFeature2?: string
  pwaFeature3?: string
  pwaInstallBtn?: string
  pwaInstalledText?: string
  pwaInstallingText?: string
  pwaIosInstructions?: string
  pwaAndroidInstructions?: string
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
  platforms: string[]
}

export function PWAInstall({
  logo,
  siteName,
  pwaTagline,
  pwaFeature1,
  pwaFeature2,
  pwaFeature3,
  pwaInstallBtn,
  pwaInstalledText,
  pwaInstallingText,
  pwaIosInstructions,
  pwaAndroidInstructions,
}: PWAInstallProps) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const [installing, setInstalling] = useState(false)
  const promptRef = useRef<BeforeInstallPromptEvent | null>(null)

  // Detect platform & install state
  useEffect(() => {
    if (typeof navigator === 'undefined') return
    const ua = navigator.userAgent
    const ios =
      ua.includes('iPhone') ||
      ua.includes('iPad') ||
      (ua.includes('Mac') && 'ontouchend' in document)
    setIsIOS(ios)

    // Robust standalone detection across all browsers (iOS Safari, Chrome Android, Edge desktop)
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true
    setIsInstalled(standalone)

    // Register the service worker — ONLY in production.
    // In dev, the SW caches JS bundles cache-first, which breaks HMR and causes
    // stale module errors ("module factory is not available"). Production builds
    // have content-hashed filenames so cache-first is safe there.
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // SW registration failure is non-fatal; the install button still works
        // via beforeinstallprompt on browsers that don't require a SW.
      })
    } else if ('serviceWorker' in navigator) {
      // In dev: unregister any existing service worker so it stops caching
      // stale bundles. This clears the old cache that causes the
      // "module factory is not available" error.
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((r) => r.unregister())
      }).catch(() => {})
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault()
      const promptEvent = e as BeforeInstallPromptEvent
      promptRef.current = promptEvent
      setDeferredPrompt(promptEvent)
      setShowInstructions(false)
    }

    const handleInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      promptRef.current = null
      setInstalling(false)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)

    // Listen for display-mode changes (covers all install surfaces)
    const mq = window.matchMedia('(display-mode: standalone)')
    const handleDisplayChange = (ev: MediaQueryListEvent) => {
      setIsInstalled(ev.matches)
    }
    if (mq.addEventListener) {
      mq.addEventListener('change', handleDisplayChange)
    } else {
      // Safari fallback
      mq.addListener(handleDisplayChange)
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
      if (mq.removeEventListener) {
        mq.removeEventListener('change', handleDisplayChange)
      } else {
        mq.removeListener(handleDisplayChange)
      }
    }
  }, [])

  const handleInstallClick = useCallback(async () => {
    // Already installed — nothing to do
    if (isInstalled) return

    const promptEvent = promptRef.current || deferredPrompt
    if (promptEvent) {
      try {
        setInstalling(true)
        await promptEvent.prompt()
        const choice = await promptEvent.userChoice
        if (choice.outcome === 'accepted') {
          setIsInstalled(true)
        }
        promptRef.current = null
        setDeferredPrompt(null)
      } catch {
        // If prompt fails, fall back to instructions
        setShowInstructions(true)
      } finally {
        setInstalling(false)
      }
      return
    }

    // No native prompt available (iOS or unsupported) — show instructions
    setShowInstructions(true)
  }, [deferredPrompt, isInstalled])

  const pills = [
    { icon: Calendar, label: pwaFeature1 || 'Easy Booking' },
    { icon: Gift, label: pwaFeature2 || 'Exclusive Deals' },
    { icon: Wifi, label: pwaFeature3 || 'Offline Access' },
  ]

  return (
    <section
      id="pwa-install"
      className="relative py-24 sm:py-32 overflow-hidden flex items-center justify-center"
      style={{
        background:
          'radial-gradient(ellipse at 50% 40%, #1a1714 0%, #0d0a08 55%, #050403 100%)',
      }}
    >
      {/* ===== Ambient bronze glow blobs (NO text outside phone) ===== */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-10 -left-10 h-[420px] w-[420px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,160,86,0.30), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.22, 1], opacity: [0.30, 0.50, 0.30] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-10 -right-10 h-[480px] w-[480px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(184,132,58,0.28), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(240,200,120,0.18), transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Subtle top divider line */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(212,160,86,0.55), transparent)',
        }}
      />

      {/* ===== 3D PHONE MOCKUP ===== */}
      <div
        className="relative z-10"
        style={{ perspective: '1200px', perspectiveOrigin: '50% 40%' }}
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateY(-8deg) rotateX(4deg)',
          }}
          className="relative"
        >
          {/* Side buttons (left: volume up/down; right: power) */}
          <div
            aria-hidden
            className="absolute -left-[3px] top-[120px] h-10 w-[3px] rounded-l-sm"
            style={{
              background: 'linear-gradient(180deg,#f0c878,#b8843a)',
              transform: 'translateZ(-1px)',
            }}
          />
          <div
            aria-hidden
            className="absolute -left-[3px] top-[175px] h-10 w-[3px] rounded-l-sm"
            style={{
              background: 'linear-gradient(180deg,#f0c878,#b8843a)',
              transform: 'translateZ(-1px)',
            }}
          />
          <div
            aria-hidden
            className="absolute -right-[3px] top-[150px] h-14 w-[3px] rounded-r-sm"
            style={{
              background: 'linear-gradient(180deg,#f0c878,#b8843a)',
              transform: 'translateZ(-1px)',
            }}
          />

          {/* Phone frame: gold gradient edge via 4px padding */}
          <div
            className="relative rounded-[2.5rem] p-[4px] shadow-2xl"
            style={{
              background:
                'linear-gradient(135deg, #f0c878 0%, #d4a056 45%, #b8843a 100%)',
              boxShadow:
                '0 40px 80px -20px rgba(0,0,0,0.85), 0 0 60px rgba(212,160,86,0.25), inset 0 0 1px rgba(255,255,255,0.4)',
            }}
          >
            {/* Inner charcoal body — real phone aspect ratio (9:19.5) */}
            <div
              className="relative rounded-[2.25rem] overflow-hidden"
              style={{
                background: '#0d0b09',
                width: 'min(78vw, 290px)',
                aspectRatio: '9 / 19.5',
              }}
            >
              {/* Notch / camera pill */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 mt-2">
                <div
                  className="h-1.5 w-12 rounded-full"
                  style={{ background: '#000' }}
                />
                <div
                  className="h-2 w-2 rounded-full"
                  style={{
                    background: 'radial-gradient(circle,#1a1a1a 30%,#000 70%)',
                    boxShadow: 'inset 0 0 2px rgba(80,80,80,0.5)',
                  }}
                />
              </div>

              {/* Screen content container */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-between px-5 pt-9 pb-6 text-center">
                {/* Diagonal light reflection overlay */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 25%, transparent 45%, transparent 70%, rgba(255,255,255,0.04) 100%)',
                  }}
                />

                {/* Logo with bronze glow */}
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className="h-14 w-14 rounded-full flex items-center justify-center overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(212,160,86,0.18), transparent 70%)',
                      filter: 'drop-shadow(0 0 12px rgba(212,160,86,0.55))',
                    }}
                  >
                    <img
                      src={logo}
                      alt="CHAPI logo"
                      className="h-12 w-12 object-contain"
                      style={{
                        filter:
                          'drop-shadow(0 0 8px rgba(200,146,74,0.7)) brightness(1.1)',
                      }}
                    />
                  </div>
                  <h3 className="font-display font-bold text-stone-50 text-xl tracking-[0.18em] leading-none">
                    {siteName || 'CHAPI'}
                  </h3>
                  <p className="text-stone-400 text-[11px] tracking-wide">
                    {pwaTagline || 'Premium cuts in your pocket'}
                  </p>
                </motion.div>

                {/* Feature pills row */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="flex flex-wrap items-center justify-center gap-1.5"
                >
                  {pills.map((pill) => {
                    const Icon = pill.icon
                    return (
                      <span
                        key={pill.label}
                        className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-medium text-stone-200"
                        style={{
                          border: '1px solid rgba(212,160,86,0.55)',
                          background: 'rgba(212,160,86,0.08)',
                          backdropFilter: 'blur(4px)',
                        }}
                      >
                        <Icon
                          className="h-2.5 w-2.5"
                          style={{ color: '#f0c878' }}
                        />
                        {pill.label}
                      </span>
                    )
                  })}
                </motion.div>

                {/* Install App button + instructions */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex flex-col items-center gap-1.5 w-full"
                >
                  <Button
                    type="button"
                    onClick={handleInstallClick}
                    disabled={isInstalled || installing}
                    className="relative w-full h-9 rounded-full font-semibold text-[12px] text-stone-900 hover:brightness-105 active:scale-[0.98] transition-all"
                    style={{
                      background:
                        'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
                      boxShadow:
                        '0 6px 18px -4px rgba(212,160,86,0.6), inset 0 1px 0 rgba(255,255,255,0.35)',
                    }}
                  >
                    {isInstalled ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        {pwaInstalledText || 'App Installed'} ✓
                      </>
                    ) : installing ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                          className="inline-block"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </motion.span>
                        {pwaInstallingText || 'Installing…'}
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" />
                        {pwaInstallBtn || 'Install App'}
                      </>
                    )}
                  </Button>

                  <AnimatePresence>
                    {showInstructions && !isInstalled && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full overflow-hidden"
                      >
                        <div
                          className="w-full rounded-lg px-2.5 py-2 flex items-start gap-1.5 text-left"
                          style={{
                            background: 'rgba(212,160,86,0.10)',
                            border: '1px solid rgba(212,160,86,0.35)',
                          }}
                        >
                          {isIOS ? (
                            <Share
                              className="h-3 w-3 mt-0.5 shrink-0"
                              style={{ color: '#f0c878' }}
                            />
                          ) : (
                            <Plus
                              className="h-3 w-3 mt-0.5 shrink-0"
                              style={{ color: '#f0c878' }}
                            />
                          )}
                          <p className="text-[9px] leading-snug text-stone-300">
                            {isIOS
                              ? (pwaIosInstructions || "To install: tap the Share button, then 'Add to Home Screen'")
                              : (pwaAndroidInstructions || 'Use your browser menu > Install app')}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!showInstructions && !isInstalled && (
                    <p className="text-stone-500 text-[9px] leading-snug">
                      or use browser menu &gt; Add to Home Screen
                    </p>
                  )}

                  {isInstalled && (
                    <p className="text-stone-500 text-[9px] leading-snug">
                      You&apos;re using the CHAPI app
                    </p>
                  )}
                </motion.div>
              </div>

              {/* Bottom home indicator */}
              <div
                aria-hidden
                className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-[3px] w-20 rounded-full z-30"
                style={{ background: 'rgba(245,230,200,0.45)' }}
              />
            </div>
          </div>

          {/* Phone ground shadow */}
          <div
            aria-hidden
            className="absolute left-1/2 -translate-x-1/2 -bottom-6 h-6 w-[70%] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse, rgba(0,0,0,0.65) 0%, transparent 70%)',
              filter: 'blur(8px)',
              transform: 'translateZ(-10px)',
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}
