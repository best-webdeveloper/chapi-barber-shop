'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Scissors } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/hooks/use-language'
import { cn } from '@/lib/utils'

interface NavbarProps {
  logo: string
  secondLogo?: string
  siteName: string
  siteSubtitle?: string
  phone: string
  onBookClick: () => void
}

export function Navbar({ logo, secondLogo, siteName, siteSubtitle, phone, onBookClick }: NavbarProps) {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')

  const navLinks = useMemo(() => [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.team, href: '#team' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.celebrities, href: '#celebrities' },
    { label: t.nav.videos, href: '#videos' },
    { label: t.nav.contact, href: '#contact' },
  ], [t])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the nav link for the section currently in view.
  // Uses IntersectionObserver on each section element — efficient, no scroll
  // listeners. Picks the section whose centre is closest to the viewport top.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Choose the entry with the largest intersection ratio that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      {
        // Trigger when a section's top crosses ~40% of the viewport height,
        // so the active link updates as you scroll past each section.
        rootMargin: '-40% 0px -50% 0px',
        threshold: [0, 0.1, 0.3, 0.6],
      }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [navLinks])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-dark py-2.5 shadow-2xl shadow-black/40'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo + Brand — LARGER than nav links for proper hierarchy */}
            <button
              onClick={() => handleNav('#home')}
              className="flex items-center gap-2 sm:gap-3 group shrink-0"
            >
              {/* Main logo */}
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 overflow-hidden rounded-full ring-2 ring-bronze/30 group-hover:ring-bronze/60 transition-all duration-300 shrink-0">
                {logo ? (
                  <img src={logo} alt={siteName} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full bg-charcoal flex items-center justify-center">
                    <Scissors className="h-5 w-5 text-bronze" />
                  </div>
                )}
              </div>

              {/* Brand text — multi-color gradient, LARGER than nav links */}
              <div className="text-left leading-none">
                <span
                  className="block font-display font-bold tracking-[0.15em] text-base sm:text-lg"
                  style={{
                    background: 'linear-gradient(135deg, #fde8b8 0%, #f0c878 25%, #d4a056 50%, #e8c878 75%, #b8843a 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 1px 6px rgba(212,160,86,0.4))',
                  }}
                >
                  {siteName || 'CHAPI'}
                </span>
                <span className="block text-[9px] sm:text-[10px] tracking-[0.25em] text-bronze font-medium mt-0.5">
                  {siteSubtitle || 'Barber Shop'}
                </span>
              </div>

              {/* Second logo — visible on all sizes */}
              {secondLogo && (
                <div className="relative h-9 w-9 sm:h-11 sm:w-11 overflow-hidden rounded-lg ring-1 ring-bronze/20 bg-white/5 group-hover:ring-bronze/50 transition-all duration-300 ml-1 shrink-0">
                  <img
                    src={secondLogo}
                    alt={`${siteName} secondary logo`}
                    className="h-full w-full object-contain p-1"
                  />
                </div>
              )}
            </button>

            {/* Desktop nav — hidden on mobile/tablet */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className={cn(
                      'relative text-sm font-medium transition-colors tracking-wide group',
                      isActive
                        ? 'text-bronze'
                        : 'text-stone-300 hover:text-bronze'
                    )}
                  >
                    {link.label}
                    {/* Active underline indicator */}
                    <span
                      className={cn(
                        'absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-bronze to-bronze-light transition-all duration-300',
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-60'
                      )}
                    />
                  </button>
                )
              })}
            </nav>

            {/* Right side: phone (desktop), Book Now, hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href={`tel:${phone}`}
                className="hidden xl:flex items-center gap-2 text-sm text-stone-300 hover:text-bronze transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span className="font-medium">{phone}</span>
              </a>
              <Button
                onClick={onBookClick}
                className="hidden sm:inline-flex bg-bronze hover:bg-bronze-dark text-charcoal-deep font-semibold tracking-wide shadow-lg shadow-bronze/20 h-10 px-5"
              >
                {t.nav.bookNow}
              </Button>
              {/* Hamburger — visible on mobile/tablet only */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden h-10 w-10 flex items-center justify-center text-stone-100 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu — premium full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-charcoal-deep/90 backdrop-blur-xl"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="absolute right-0 top-0 h-full w-[78%] max-w-xs bg-charcoal-deep border-l border-bronze/20 p-6 pt-20 flex flex-col gap-1"
            >
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href
                return (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    onClick={() => handleNav(link.href)}
                    className={cn(
                      'text-left py-3.5 px-3 text-base font-display rounded-xl transition-all border-b border-white/5 flex items-center gap-2',
                      isActive
                        ? 'text-bronze bg-bronze/10'
                        : 'text-stone-200 hover:text-bronze hover:bg-white/5'
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full transition-all',
                        isActive ? 'bg-bronze' : 'bg-transparent'
                      )}
                    />
                    {link.label}
                  </motion.button>
                )
              })}
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-2 py-3.5 px-3 text-stone-300 hover:text-bronze transition-colors"
              >
                <Phone className="h-4 w-4 text-bronze" />
                {phone}
              </a>
              <Button
                onClick={() => {
                  setMobileOpen(false)
                  onBookClick()
                }}
                className="mt-4 bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold py-5 text-base"
              >
                {t.nav.bookNow}
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
