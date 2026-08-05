'use client'

import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Check, Scissors } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LogoShowcaseProps {
  logo: string
  downloadText?: string
  caption?: string
}

export function LogoShowcase({ logo, downloadText, caption }: LogoShowcaseProps) {
  const [downloaded, setDownloaded] = useState(false)

  const handleDownload = useCallback(() => {
    const a = document.createElement('a')
    a.href = logo
    a.download = 'chapi-barber-shop-logo.png'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2500)
  }, [logo])

  return (
    <section
      id="logo-showcase"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 30% 20%, rgba(212,160,86,0.12) 0%, transparent 45%), radial-gradient(ellipse at 70% 80%, rgba(184,132,58,0.10) 0%, transparent 50%), #050403',
      }}
    >
      {/* Ambient glow blobs (static, no rotation) */}
      <div
        aria-hidden
        className="absolute top-[5%] left-[10%] h-[500px] w-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,200,120,0.25), transparent 70%)', filter: 'blur(90px)' }}
      />
      <div
        aria-hidden
        className="absolute bottom-[8%] right-[12%] h-[560px] w-[560px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(200,146,74,0.22), transparent 70%)', filter: 'blur(100px)' }}
      />

      {/* Top + bottom accent dividers */}
      <div aria-hidden className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(240,200,120,0.65), rgba(212,160,86,0.85), rgba(240,200,120,0.65), transparent)' }} />
      <div aria-hidden className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,86,0.65), rgba(240,200,120,0.85), rgba(212,160,86,0.65), transparent)' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ===== Center stage: clean logo display ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-bronze">
              {caption || 'Official Brand Mark'}
            </span>
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
          </div>

          {/* Logo card — a clean, premium framed display.
              No rotating rings, no circling stars, no animation around it.
              Just a solid gold-bordered card with the logo centered. */}
          <div
            className="relative rounded-3xl p-8 sm:p-12 lg:p-16 flex items-center justify-center"
            style={{
              background: 'linear-gradient(160deg, #14110d 0%, #0d0b09 50%, #14110d 100%)',
              border: '1px solid rgba(212,160,86,0.3)',
              boxShadow: '0 30px 80px -20px rgba(0,0,0,0.8), 0 0 60px rgba(212,160,86,0.15), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            {/* Corner accents — small bronze marks in each corner (static) */}
            <div className="absolute top-3 left-3 h-6 w-6 border-t border-l rounded-tl-lg" style={{ borderColor: 'rgba(212,160,86,0.4)' }} />
            <div className="absolute top-3 right-3 h-6 w-6 border-t border-r rounded-tr-lg" style={{ borderColor: 'rgba(212,160,86,0.4)' }} />
            <div className="absolute bottom-3 left-3 h-6 w-6 border-b border-l rounded-bl-lg" style={{ borderColor: 'rgba(212,160,86,0.4)' }} />
            <div className="absolute bottom-3 right-3 h-6 w-6 border-b border-r rounded-br-lg" style={{ borderColor: 'rgba(212,160,86,0.4)' }} />

            {/* The logo — static, with a subtle drop-shadow glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={logo}
                alt="CHAPI Barber Shop — Official Logo"
                className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 object-contain"
                style={{
                  filter: 'drop-shadow(0 0 30px rgba(212,160,86,0.3)) brightness(1.08) contrast(1.08)',
                }}
              />
            </motion.div>

            {/* Decorative scissors icon at top of card (static) */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 h-8 w-8 rounded-full flex items-center justify-center" style={{ background: '#0d0b09', border: '1px solid rgba(212,160,86,0.4)' }}>
              <Scissors className="h-4 w-4" style={{ color: '#f0c878' }} />
            </div>
          </div>

          {/* Download button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-10 flex flex-col items-center gap-3"
          >
            <Button
              type="button"
              onClick={handleDownload}
              className="group relative h-14 px-10 rounded-full font-display font-bold text-base text-stone-900 hover:brightness-105 active:scale-[0.98] transition-all"
              style={{
                background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
                boxShadow: '0 12px 32px -8px rgba(212,160,86,0.7), 0 0 40px rgba(240,200,120,0.35), inset 0 1px 0 rgba(255,255,255,0.4)',
              }}
            >
              {downloaded ? (
                <>
                  <Check className="h-5 w-5 mr-2" />
                  Downloaded!
                </>
              ) : (
                <>
                  <Download className="h-5 w-5 mr-2 transition-transform group-hover:translate-y-0.5" />
                  {downloadText || 'Download Logo'}
                </>
              )}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
