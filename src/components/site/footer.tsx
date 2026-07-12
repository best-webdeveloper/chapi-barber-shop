'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Scissors, Phone, MapPin, Instagram, Music2, Heart, Youtube } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'

interface FooterProps {
  logo: string
  secondLogo?: string
  siteName: string
  siteSubtitle?: string
  phone: string
  address: string
  footerText: string
  footerExploreLabel?: string
  footerGetInTouchLabel?: string
  instagram?: string | null
  tiktok?: string | null
  shopInstagram?: string | null
  shopTiktok?: string | null
  shopYoutube?: string | null
  onAdminTrigger: () => void
}

export function Footer({
  logo,
  secondLogo: _secondLogo,
  siteName,
  siteSubtitle,
  phone,
  address,
  footerText: _footerText,
  footerExploreLabel,
  footerGetInTouchLabel,
  instagram,
  tiktok,
  shopInstagram,
  shopTiktok,
  shopYoutube,
  onAdminTrigger,
}: FooterProps) {
  const { t } = useLanguage()
  const clickCount = useRef(0)
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [hint, setHint] = useState(false)
  const [remaining, setRemaining] = useState(5)

  const handleSecretClick = () => {
    clickCount.current += 1
    const left = 5 - clickCount.current
    setRemaining(Math.max(0, left))

    if (clickCount.current >= 3) {
      setHint(true)
    }

    if (clickCount.current >= 5) {
      clickCount.current = 0
      setHint(false)
      setRemaining(5)
      onAdminTrigger()
      return
    }

    if (clickTimer.current) clearTimeout(clickTimer.current)
    clickTimer.current = setTimeout(() => {
      clickCount.current = 0
      setHint(false)
      setRemaining(5)
    }, 1500)
  }

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Celebrities', href: '#celebrities' },
    { label: 'Videos', href: '#videos' },
    { label: 'Contact', href: '#contact' },
  ]

  // Use shop links if available, otherwise fall back to owner links
  const tiktokLink = shopTiktok || tiktok
  const instagramLink = shopInstagram || instagram

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d0b09 0%, #080705 100%)' }}
    >
      {/* Top bronze accent line */}
      <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,86,0.6), transparent)' }} />

      {/* Decorative glow */}
      <motion.div
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-1/2 -translate-x-1/2 h-40 w-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(212,160,86,0.08), transparent 70%)', filter: 'blur(40px)' }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-14 w-14 rounded-full overflow-hidden" style={{ border: '2px solid rgba(212,160,86,0.4)' }}>
                {logo ? (
                  <img
                    src={logo}
                    alt={siteName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center" style={{ background: '#1a1208' }}>
                    <Scissors className="h-7 w-7" style={{ color: '#d4a056' }} />
                  </div>
                )}
              </div>
              <div>
                <p
                  className="font-display font-bold text-xl tracking-wide"
                  style={{
                    background: 'linear-gradient(135deg, #fde8b8 0%, #f0c878 25%, #d4a056 50%, #e8c878 75%, #b8843a 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 1px 6px rgba(212,160,86,0.4))',
                  }}
                >
                  {siteName || 'CHAPI'}
                </p>
                <p className="text-xs tracking-[0.3em] uppercase" style={{ color: '#f0c878' }}>
                  {siteSubtitle || 'Barber Shop'}
                </p>
              </div>
            </div>

            {/* Social — individually editable shop links */}
            <div className="mt-6 flex flex-wrap gap-3">
              {tiktokLink && (
                <a
                  href={tiktokLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 w-11 rounded-xl flex items-center justify-center transition-all hover:scale-110 group"
                  style={{ background: 'rgba(212,160,86,0.1)', border: '1px solid rgba(212,160,86,0.3)' }}
                  aria-label="TikTok"
                >
                  <Music2 className="h-5 w-5 transition-colors" style={{ color: '#f0c878' }} />
                </a>
              )}
              {instagramLink && (
                <a
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 w-11 rounded-xl flex items-center justify-center transition-all hover:scale-110 group"
                  style={{ background: 'rgba(212,160,86,0.1)', border: '1px solid rgba(212,160,86,0.3)' }}
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5 transition-colors" style={{ color: '#f0c878' }} />
                </a>
              )}
              {shopYoutube && (
                <a
                  href={shopYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 w-11 rounded-xl flex items-center justify-center transition-all hover:scale-110 group"
                  style={{ background: 'rgba(212,160,86,0.1)', border: '1px solid rgba(212,160,86,0.3)' }}
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5 transition-colors" style={{ color: '#f0c878' }} />
                </a>
              )}
              <a
                href={`tel:${phone}`}
                className="h-11 w-11 rounded-xl flex items-center justify-center transition-all hover:scale-110 group"
                style={{ background: 'rgba(212,160,86,0.1)', border: '1px solid rgba(212,160,86,0.3)' }}
                aria-label="Phone"
              >
                <Phone className="h-5 w-5 transition-colors" style={{ color: '#f0c878' }} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5" style={{ color: '#f0d090' }}>
              {footerExploreLabel || t.footer.explore}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() =>
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="text-sm transition-colors hover:underline"
                    style={{ color: '#a8a29e' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5" style={{ color: '#f0d090' }}>
              {footerGetInTouchLabel || 'Get in Touch'}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5" style={{ color: '#d4a056' }} />
                <span className="text-sm leading-relaxed" style={{ color: '#d6d3d1' }}>
                  {address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" style={{ color: '#d4a056' }} />
                <a
                  href={`tel:${phone}`}
                  className="text-sm transition-colors hover:text-bronze"
                  style={{ color: '#d6d3d1' }}
                >
                  {phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar — removed the "Always fun, always happy" footerText writing */}
        <div className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(212,160,86,0.15)' }}>
          <p className="text-xs text-center sm:text-left" style={{ color: '#78716c' }}>
            © {new Date().getFullYear()} {siteName}. {t.common.allRightsReserved}.
          </p>

          {/* Hidden admin trigger — the dot */}
          <div className="flex items-center gap-2">
            {hint && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] tracking-wider"
                style={{ color: 'rgba(212,160,86,0.6)' }}
              >
                {remaining} more...
              </motion.span>
            )}
            <button
              onClick={handleSecretClick}
              className="h-2 w-2 rounded-full transition-colors"
              style={{ background: '#44403c' }}
              aria-label="."
              title=""
            />
            <span className="text-xs flex items-center gap-1" style={{ color: '#57534e' }}>
              {t.common.madeWith} <Heart className="h-3 w-3" style={{ color: '#b8843a', fill: 'rgba(184,132,58,0.5)' }} /> {t.common.inHawassa}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
