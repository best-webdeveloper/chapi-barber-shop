'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar,
  Gift,
  Wifi,
  Download,
  Check,
  Share,
  Plus,
  Scissors,
  Star,
  Bell,
  Clock,
  Phone,
  MapPin,
  Instagram,
  Award,
  ChevronRight,
} from 'lucide-react'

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

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    setIsInstalled(standalone)

    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    } else if ('serviceWorker' in navigator) {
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

    const mq = window.matchMedia('(display-mode: standalone)')
    const handleDisplayChange = (ev: MediaQueryListEvent) => {
      setIsInstalled(ev.matches)
    }
    if (mq.addEventListener) {
      mq.addEventListener('change', handleDisplayChange)
    } else {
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
        setShowInstructions(true)
      } finally {
        setInstalling(false)
      }
      return
    }

    setShowInstructions(true)
  }, [deferredPrompt, isInstalled])

  const features = [
    { icon: Calendar, label: pwaFeature1 || 'Easy Booking', color: '#f0c878', bg: 'rgba(240,200,120,0.15)', border: 'rgba(240,200,120,0.4)' },
    { icon: Gift, label: pwaFeature2 || 'Exclusive Deals', color: '#d4a056', bg: 'rgba(212,160,86,0.15)', border: 'rgba(212,160,86,0.4)' },
    { icon: Wifi, label: pwaFeature3 || 'Offline Access', color: '#b8843a', bg: 'rgba(184,132,58,0.15)', border: 'rgba(184,132,58,0.4)' },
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
      {/* ===== Ambient bronze glow blobs ===== */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-10 -left-10 h-[420px] w-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,160,86,0.30), transparent 70%)', filter: 'blur(80px)' }}
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.22, 1], opacity: [0.30, 0.50, 0.30] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-10 -right-10 h-[480px] w-[480px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,132,58,0.28), transparent 70%)', filter: 'blur(90px)' }}
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,200,120,0.18), transparent 70%)', filter: 'blur(70px)' }}
      />

      {/* Top divider */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,86,0.55), transparent)' }}
      />

      {/* ===== Section heading (above the phone) ===== */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-bronze">
              Mobile App
            </span>
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
          </div>
          <h2
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight mb-3"
            style={{
              background: 'linear-gradient(135deg, #fde8b8, #f0c878, #d4a056)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 12px rgba(212,160,86,0.3))',
            }}
          >
            CHAPI in your pocket
          </h2>
          <p className="text-sm sm:text-base text-stone-400 max-w-lg mx-auto">
            {pwaTagline || 'Everything below lives inside the app — install it for free.'}
          </p>
        </motion.div>

        {/* ===== 3D PHONE — ONE static screen, everything inside =====
            No cycling screens, no offer banner, no pricing. Just a clean
            app home screen with features + install button. */}
        <div className="flex justify-center">
          <div style={{ perspective: '1400px', perspectiveOrigin: '50% 40%' }}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transformStyle: 'preserve-3d',
                transform: 'rotateY(-10deg) rotateX(5deg)',
              }}
              className="relative"
            >
              {/* Side buttons */}
              <div aria-hidden className="absolute -left-[4px] top-[140px] h-12 w-[4px] rounded-l-sm z-0" style={{ background: 'linear-gradient(180deg,#f0c878,#b8843a)', transform: 'translateZ(-1px)', boxShadow: 'inset -1px 0 2px rgba(0,0,0,0.3)' }} />
              <div aria-hidden className="absolute -left-[4px] top-[195px] h-12 w-[4px] rounded-l-sm z-0" style={{ background: 'linear-gradient(180deg,#f0c878,#b8843a)', transform: 'translateZ(-1px)', boxShadow: 'inset -1px 0 2px rgba(0,0,0,0.3)' }} />
              <div aria-hidden className="absolute -right-[4px] top-[170px] h-16 w-[4px] rounded-r-sm z-0" style={{ background: 'linear-gradient(180deg,#f0c878,#b8843a)', transform: 'translateZ(-1px)', boxShadow: 'inset 1px 0 2px rgba(0,0,0,0.3)' }} />

              {/* Phone frame: gold gradient edge */}
              <div
                className="relative rounded-[2.75rem] p-[5px] shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 45%, #b8843a 100%)',
                  boxShadow: '0 50px 100px -20px rgba(0,0,0,0.9), 0 0 80px rgba(212,160,86,0.3), inset 0 0 2px rgba(255,255,255,0.5)',
                }}
              >
                {/* Inner phone body — standard phone aspect ratio (9:19.5) */}
                <div
                  className="relative rounded-[2.4rem] overflow-hidden"
                  style={{
                    background: 'linear-gradient(180deg, #0d0b09 0%, #14110d 50%, #0d0b09 100%)',
                    width: 'min(82vw, 320px)',
                    aspectRatio: '9 / 19.5',
                  }}
                >
                  {/* ===== Status bar ===== */}
                  <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 pt-3 pb-1">
                    <span className="text-[11px] font-bold text-stone-100 tabular-nums">9:41</span>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-end gap-0.5">
                        {[3, 5, 7, 9].map((h, i) => (
                          <div key={i} className="w-0.5 rounded-sm" style={{ height: h, background: i < 3 ? '#f0c878' : '#4a4030' }} />
                        ))}
                      </div>
                      <Wifi className="h-3 w-3" style={{ color: '#f0c878' }} />
                      <div className="relative w-6 h-3 rounded-sm border border-stone-500 flex items-center px-0.5">
                        <div className="h-full rounded-sm" style={{ width: '78%', background: 'linear-gradient(90deg,#4ade80,#22c55e)' }} />
                        <div className="absolute -right-0.5 top-1/2 -translate-y-1/2 w-0.5 h-1.5 bg-stone-500 rounded-r" />
                      </div>
                    </div>
                  </div>

                  {/* ===== Notch ===== */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5">
                    <div className="h-1.5 w-16 rounded-full" style={{ background: '#000' }} />
                    <div className="h-3 w-3 rounded-full" style={{ background: 'radial-gradient(circle,#1a1a1a 30%,#000 70%)', boxShadow: 'inset 0 0 2px rgba(80,80,80,0.5), 0 0 2px rgba(240,200,120,0.3)' }} />
                  </div>

                  {/* ===== Screen content — ONE static home screen ===== */}
                  <div className="absolute inset-0 pt-10 pb-14 px-4 flex flex-col">
                    {/* Diagonal light reflection */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 z-20" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 25%, transparent 45%, transparent 70%, rgba(255,255,255,0.04) 100%)' }} />

                    {/* App header bar */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg overflow-hidden flex items-center justify-center" style={{ background: 'radial-gradient(circle, rgba(212,160,86,0.2), transparent 70%)' }}>
                          <img src={logo} alt="CHAPI" className="h-7 w-7 object-contain" style={{ filter: 'drop-shadow(0 0 4px rgba(200,146,74,0.7)) brightness(1.1)' }} />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold text-stone-50 leading-none tracking-wide">{siteName || 'CHAPI'}</p>
                          <p className="text-[8px] text-bronze leading-none mt-0.5">{pwaTagline || 'Premium cuts'}</p>
                        </div>
                      </div>
                      <div className="h-7 w-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(212,160,86,0.12)', border: '1px solid rgba(212,160,86,0.25)' }}>
                        <Bell className="h-3.5 w-3.5" style={{ color: '#f0c878' }} />
                      </div>
                    </div>

                    {/* Welcome banner — NO offer, just a greeting card */}
                    <div
                      className="relative rounded-2xl p-3 mb-3 overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, rgba(240,200,120,0.15) 0%, rgba(184,132,58,0.05) 100%)',
                        border: '1px solid rgba(212,160,86,0.3)',
                      }}
                    >
                      <div className="flex items-center gap-1 mb-1">
                        <Scissors className="h-3 w-3" style={{ color: '#f0c878' }} />
                        <span className="text-[8px] font-bold text-bronze uppercase tracking-wider">Welcome</span>
                      </div>
                      <p className="text-[11px] font-bold text-stone-50 leading-tight">Book your next cut</p>
                      <p className="text-[9px] text-stone-300 leading-snug mt-0.5">Fast, easy, and always premium.</p>
                      {/* Decorative glow */}
                      <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(240,200,120,0.25), transparent 70%)' }} />
                    </div>

                    {/* Feature grid — 3 features, each with distinct bronze shade */}
                    <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                      {features.map((feat, i) => {
                        const Icon = feat.icon
                        return (
                          <div
                            key={i}
                            className="rounded-xl p-2 flex flex-col items-center gap-1 text-center"
                            style={{
                              background: feat.bg,
                              border: `1px solid ${feat.border}`,
                            }}
                          >
                            <div
                              className="h-7 w-7 rounded-lg flex items-center justify-center"
                              style={{ background: `linear-gradient(135deg, ${feat.color}, ${feat.color}cc)`, boxShadow: `0 2px 8px ${feat.color}55` }}
                            >
                              <Icon className="h-3.5 w-3.5" style={{ color: '#1a1208' }} />
                            </div>
                            <span className="text-[8px] font-semibold text-stone-100 leading-tight">{feat.label}</span>
                          </div>
                        )
                      })}
                    </div>

                    {/* Rating + stats row */}
                    <div className="flex items-center justify-between rounded-xl p-2 mb-2" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div className="flex items-center gap-1">
                        {[0,1,2,3,4].map((s) => (
                          <Star key={s} className="h-2.5 w-2.5" style={{ color: '#f0c878', fill: '#f0c878' }} />
                        ))}
                        <span className="text-[8px] text-stone-300 ml-1 font-semibold">4.9</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="h-2.5 w-2.5" style={{ color: '#f0c878' }} />
                        <span className="text-[8px] text-stone-300 font-semibold">12K+ cuts</span>
                      </div>
                    </div>

                    {/* Quick action chips */}
                    <div className="flex gap-1.5 mb-2">
                      <div className="flex-1 rounded-lg py-1.5 px-2 flex items-center justify-center gap-1" style={{ background: 'rgba(212,160,86,0.12)', border: '1px solid rgba(212,160,86,0.25)' }}>
                        <Phone className="h-2.5 w-2.5" style={{ color: '#f0c878' }} />
                        <span className="text-[8px] font-medium text-stone-100">Call</span>
                      </div>
                      <div className="flex-1 rounded-lg py-1.5 px-2 flex items-center justify-center gap-1" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <MapPin className="h-2.5 w-2.5" style={{ color: '#f0c878' }} />
                        <span className="text-[8px] font-medium text-stone-100">Find</span>
                      </div>
                      <div className="flex-1 rounded-lg py-1.5 px-2 flex items-center justify-center gap-1" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <Instagram className="h-2.5 w-2.5" style={{ color: '#f0c878' }} />
                        <span className="text-[8px] font-medium text-stone-100">Follow</span>
                      </div>
                    </div>

                    {/* Latest review strip */}
                    <div className="rounded-xl p-2 mb-2" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[8px] font-bold text-bronze uppercase tracking-wider">Latest Review</span>
                        <div className="flex items-center gap-0.5">
                          {[0,1,2,3,4].map((s) => (
                            <Star key={s} className="h-2 w-2" style={{ color: '#f0c878', fill: '#f0c878' }} />
                          ))}
                        </div>
                      </div>
                      <p className="text-[8px] text-stone-300 leading-tight italic">&ldquo;Best fade in Hawassa. Always on point!&rdquo;</p>
                      <p className="text-[7px] text-stone-500 mt-0.5">— Yonas T.</p>
                    </div>

                    {/* Location + hours mini card */}
                    <div className="rounded-xl p-2 mb-2 flex items-center gap-2" style={{ background: 'rgba(212,160,86,0.06)', border: '1px solid rgba(212,160,86,0.15)' }}>
                      <div className="h-7 w-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(212,160,86,0.15)' }}>
                        <MapPin className="h-3.5 w-3.5" style={{ color: '#f0c878' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[8px] font-bold text-stone-100 leading-none">Hawassa, Ethiopia</p>
                        <p className="text-[7px] text-stone-400 mt-0.5">Open now · Until 21:00</p>
                      </div>
                      <div className="flex items-center gap-0.5">
                        <div className="h-1.5 w-1.5 rounded-full" style={{ background: '#22c55e', boxShadow: '0 0 4px #22c55e' }} />
                      </div>
                    </div>

                    {/* Popular services mini-list — NO prices */}
                    <div className="mb-2">
                      <p className="text-[8px] font-bold text-bronze uppercase tracking-wider mb-1.5">Popular Services</p>
                      <div className="space-y-1">
                        {[
                          { name: 'Signature Fade', icon: Scissors },
                          { name: 'Beard Design', icon: Star },
                        ].map((srv) => {
                          const Icon = srv.icon
                          return (
                            <div key={srv.name} className="flex items-center gap-1.5 rounded-lg p-1.5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                              <div className="h-5 w-5 rounded flex items-center justify-center shrink-0" style={{ background: 'rgba(212,160,86,0.12)' }}>
                                <Icon className="h-2.5 w-2.5" style={{ color: '#f0c878' }} />
                              </div>
                              <span className="text-[8px] font-medium text-stone-200 flex-1">{srv.name}</span>
                              <ChevronRight className="h-2.5 w-2.5" style={{ color: '#a8a29e' }} />
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Install button — INSIDE the phone, at the bottom */}
                    <div className="mt-auto">
                      <motion.button
                        type="button"
                        onClick={handleInstallClick}
                        disabled={isInstalled || installing}
                        whileTap={{ scale: 0.97 }}
                        className="w-full rounded-xl py-2.5 flex items-center justify-center gap-1.5 font-bold text-[11px] transition-all"
                        style={{
                          background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
                          color: '#1a1208',
                          boxShadow: '0 4px 14px rgba(212,160,86,0.45), inset 0 1px 0 rgba(255,255,255,0.35)',
                        }}
                      >
                        {isInstalled ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            {pwaInstalledText || 'Installed'}
                          </>
                        ) : installing ? (
                          <>
                            <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }} className="inline-block">
                              <Download className="h-3.5 w-3.5" />
                            </motion.span>
                            {pwaInstallingText || 'Installing...'}
                          </>
                        ) : (
                          <>
                            <Download className="h-3.5 w-3.5" />
                            {pwaInstallBtn || 'Install App'}
                          </>
                        )}
                      </motion.button>

                      {/* Instructions — appear below the button, inside the phone */}
                      <AnimatePresence>
                        {showInstructions && !isInstalled && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden mt-1.5"
                          >
                            <div className="rounded-lg px-2 py-1.5 flex items-start gap-1" style={{ background: 'rgba(212,160,86,0.10)', border: '1px solid rgba(212,160,86,0.3)' }}>
                              {isIOS ? (
                                <Share className="h-2.5 w-2.5 mt-0.5 shrink-0" style={{ color: '#f0c878' }} />
                              ) : (
                                <Plus className="h-2.5 w-2.5 mt-0.5 shrink-0" style={{ color: '#f0c878' }} />
                              )}
                              <p className="text-[7px] leading-tight text-stone-300">
                                {isIOS
                                  ? (pwaIosInstructions || "Tap Share → 'Add to Home Screen'")
                                  : (pwaAndroidInstructions || 'Browser menu → Install app')}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {!showInstructions && !isInstalled && (
                        <p className="text-center text-[7px] text-stone-500 mt-1">Free · No store needed · Offline</p>
                      )}
                    </div>
                  </div>

                  {/* ===== Bottom navigation bar ===== */}
                  <div className="absolute bottom-0 left-0 right-0 z-30 px-3 pb-3 pt-2" style={{ background: 'linear-gradient(to top, #0d0b09 60%, transparent)' }}>
                    <div
                      className="flex items-center justify-around rounded-2xl py-1.5 px-2"
                      style={{
                        background: 'rgba(13,11,9,0.85)',
                        border: '1px solid rgba(212,160,86,0.25)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {[
                        { label: 'Home', icon: Scissors, active: true },
                        { label: 'Book', icon: Calendar, active: false },
                        { label: 'Gallery', icon: Star, active: false },
                      ].map((tab) => {
                        const Icon = tab.icon
                        return (
                          <div
                            key={tab.label}
                            className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg"
                          >
                            <Icon className="h-4 w-4" style={{ color: tab.active ? '#f0c878' : '#6b6760' }} />
                            <span className="text-[8px] font-semibold" style={{ color: tab.active ? '#f0c878' : '#6b6760' }}>
                              {tab.label}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Home indicator */}
                  <div aria-hidden className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[3px] w-24 rounded-full z-40" style={{ background: 'rgba(245,230,200,0.45)' }} />
                </div>
              </div>

              {/* Phone ground shadow */}
              <div
                aria-hidden
                className="absolute left-1/2 -translate-x-1/2 -bottom-6 h-6 w-[75%] rounded-full"
                style={{ background: 'radial-gradient(ellipse, rgba(0,0,0,0.65) 0%, transparent 70%)', filter: 'blur(8px)', transform: 'translateZ(-10px)' }}
              />
            </motion.div>
          </div>
        </div>

        {/* Helper text below the phone */}
        <p className="text-center text-xs text-stone-500 mt-10">
          Tap <span className="text-bronze font-medium">Install App</span> to add CHAPI to your home screen
        </p>
      </div>
    </section>
  )
}
