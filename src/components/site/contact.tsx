'use client'

import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Instagram, Music2, Scissors, Navigation } from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import { cn } from '@/lib/utils'
import type { OpeningHour } from '@/lib/types'

interface ContactProps {
  title: string
  subtitle: string
  phone: string
  address: string
  addressShort: string
  openingHours: OpeningHour[]
  callToBookLabel?: string
  callToBookDesc?: string
  openingHoursLabel?: string
  openingHoursDesc?: string
  todayLabel?: string
  closedLabel?: string
  tipLabel?: string
  tipText?: string
  instagram?: string | null
  tiktok?: string | null
  logo: string
}

const GOLD_GRADIENT = 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)'
const GOLD_GRADIENT_V = 'linear-gradient(180deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)'

export function Contact({
  title,
  subtitle,
  phone,
  address,
  addressShort,
  openingHours,
  callToBookLabel,
  callToBookDesc,
  openingHoursLabel,
  openingHoursDesc,
  todayLabel,
  closedLabel,
  tipLabel,
  tipText,
  instagram,
  tiktok,
  logo,
}: ContactProps) {
  const { t } = useLanguage()
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const sortedHours = [...openingHours].sort((a, b) => a.order - b.order)

  return (
    <section
      id="contact"
      className="relative min-h-[600px] py-20 lg:py-28 overflow-hidden"
      style={{ background: '#0d0b09' }}
    >
      {/* ===== Top accent line — gold gradient hairline ===== */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: GOLD_GRADIENT, opacity: 0.55 }}
      />

      {/* ===== Multiple animated gold glow blobs (pulsing opacity / scale) ===== */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.18, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[-12%] left-[2%] h-[460px] w-[460px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,200,120,0.42), transparent 70%)' }}
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.22, 0.5, 0.22], scale: [1.12, 1, 1.12] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-[-14%] right-[2%] h-[520px] w-[520px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,160,86,0.36), transparent 70%)' }}
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.18, 0.45, 0.18], scale: [1, 1.22, 1] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[40%] left-[40%] h-[400px] w-[400px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,132,58,0.30), transparent 70%)' }}
      />

      {/* ===== Floating decorative Scissors — rotating slowly in background ===== */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[16%] right-[6%] hidden md:block pointer-events-none z-0"
      >
        <Scissors
          className="h-20 w-20"
          style={{ color: 'rgba(212,160,86,0.18)' }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-[14%] left-[5%] hidden lg:block pointer-events-none z-0"
      >
        <Scissors
          className="h-14 w-14"
          style={{ color: 'rgba(240,200,120,0.14)' }}
        />
      </motion.div>

      {/* ===== Logo watermark ===== */}
      {logo && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img
            src={logo}
            alt=""
            className="w-[70vw] max-w-[500px] h-auto opacity-[0.04] object-contain"
          />
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* ===== Custom heading — gold gradient title text ===== */}
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-4 justify-center"
          >
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-bronze">
              {t.eyebrows.findUs}
            </span>
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight bg-clip-text text-transparent"
            style={{ backgroundImage: GOLD_GRADIENT }}
          >
            {title}
          </motion.h2>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-4 text-base sm:text-lg leading-relaxed"
              style={{ color: '#d6d3d1' }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {/* ===== Two-column layout: phone info LEFT | opening hours RIGHT ===== */}
        <div className="mt-14 lg:mt-16 grid lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {/* ============ LEFT COLUMN — Phone info card ============ */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Gold gradient border via padding */}
            <div
              className="rounded-3xl p-[2px] h-full"
              style={{ background: GOLD_GRADIENT }}
            >
              <div
                className="rounded-3xl p-7 lg:p-9 h-full flex flex-col"
                style={{
                  background: 'linear-gradient(160deg, #1a1208 0%, #0d0b09 100%)',
                }}
              >
                {/* Section eyebrow */}
                <div className="flex items-center gap-2 mb-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-md"
                    style={{ background: GOLD_GRADIENT }}
                  >
                    <Phone className="h-6 w-6" style={{ color: '#1a1208' }} />
                  </div>
                  <span
                    className="text-[11px] uppercase tracking-[0.3em] font-semibold"
                    style={{ color: '#f0c878' }}
                  >
                    {callToBookLabel || t.contact.callToBook}
                  </span>
                </div>

                {/* Phone number — large clickable tel: link in gold gradient text */}
                <motion.a
                  href={`tel:${phone}`}
                  aria-label={`Call ${phone}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.99 }}
                  className="block font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight bg-clip-text text-transparent transition-all"
                  style={{ backgroundImage: GOLD_GRADIENT }}
                >
                  {phone}
                </motion.a>

                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: '#d6d3d1' }}
                >
                  {callToBookDesc || t.contact.callToBookDesc}
                </p>

                {/* Divider */}
                <div
                  className="my-6 h-px w-full"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(212,160,86,0.35), transparent)',
                  }}
                />

                {/* Address with MapPin */}
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-md"
                    style={{ background: GOLD_GRADIENT }}
                  >
                    <MapPin className="h-5 w-5" style={{ color: '#1a1208' }} />
                  </div>
                  <div className="flex-1">
                    <div
                      className="flex items-center gap-2 mb-1"
                    >
                      <span
                        className="text-[11px] uppercase tracking-[0.3em] font-semibold"
                        style={{ color: '#f0c878' }}
                      >
                        {t.contact.ourLocation}
                      </span>
                      <Navigation
                        className="h-3.5 w-3.5"
                        style={{ color: '#f0c878' }}
                      />
                    </div>
                    <p
                      className="font-display text-base sm:text-lg font-semibold leading-snug"
                      style={{ color: '#f5e6c8' }}
                    >
                      {address}
                    </p>
                    {addressShort && (
                      <p
                        className="text-xs mt-1"
                        style={{ color: '#d6d3d1' }}
                      >
                        {addressShort}
                      </p>
                    )}
                  </div>
                </div>

                {/* Social buttons — clean rounded-rectangle gold-bordered pills */}
                {(tiktok || instagram) && (
                  <div className="mt-7">
                    <p
                      className="text-[11px] uppercase tracking-[0.3em] font-semibold mb-3"
                      style={{ color: '#f0c878' }}
                    >
                      {t.common.followJourney}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {tiktok && (
                        <motion.a
                          href={tiktok}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="TikTok"
                          whileHover={{ y: -3, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="group relative flex items-center gap-2.5 px-5 py-3 rounded-2xl border transition-all overflow-hidden"
                          style={{
                            borderColor: 'rgba(212,160,86,0.3)',
                            background: 'rgba(212,160,86,0.05)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(212,160,86,0.6)'
                            e.currentTarget.style.background = 'rgba(212,160,86,0.10)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(212,160,86,0.3)'
                            e.currentTarget.style.background = 'rgba(212,160,86,0.05)'
                          }}
                        >
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-lg shrink-0"
                            style={{ background: GOLD_GRADIENT }}
                          >
                            <Music2 className="h-4 w-4" style={{ color: '#1a1208' }} />
                          </span>
                          <span
                            className="text-sm font-semibold tracking-wide"
                            style={{ color: '#f5e6c8' }}
                          >
                            TikTok
                          </span>
                        </motion.a>
                      )}
                      {instagram && (
                        <motion.a
                          href={instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Instagram"
                          whileHover={{ y: -3, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="group relative flex items-center gap-2.5 px-5 py-3 rounded-2xl border transition-all overflow-hidden"
                          style={{
                            borderColor: 'rgba(212,160,86,0.3)',
                            background: 'rgba(212,160,86,0.05)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(212,160,86,0.6)'
                            e.currentTarget.style.background = 'rgba(212,160,86,0.10)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(212,160,86,0.3)'
                            e.currentTarget.style.background = 'rgba(212,160,86,0.05)'
                          }}
                        >
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-lg shrink-0"
                            style={{ background: GOLD_GRADIENT }}
                          >
                            <Instagram className="h-4 w-4" style={{ color: '#1a1208' }} />
                          </span>
                          <span
                            className="text-sm font-semibold tracking-wide"
                            style={{ color: '#f5e6c8' }}
                          >
                            Instagram
                          </span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* ============ RIGHT COLUMN — Opening hours card ============ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          >
            {/* Gold gradient border via padding */}
            <div
              className="rounded-3xl p-[2px] h-full"
              style={{ background: GOLD_GRADIENT }}
            >
              <div
                className="rounded-3xl p-7 lg:p-9 h-full flex flex-col"
                style={{
                  background: 'linear-gradient(160deg, #1a1208 0%, #0d0b09 100%)',
                }}
              >
                {/* Heading with Clock icon */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-md"
                    style={{ background: GOLD_GRADIENT }}
                  >
                    <Clock className="h-6 w-6" style={{ color: '#1a1208' }} />
                  </div>
                  <div>
                    <h3
                      className="font-display text-xl sm:text-2xl font-bold"
                      style={{ color: '#f5e6c8' }}
                    >
                      {openingHoursLabel || t.contact.openingHours}
                    </h3>
                    <p className="text-[11px] mt-0.5" style={{ color: '#d6d3d1' }}>
                      {openingHoursDesc || t.contact.openingHoursDesc}
                    </p>
                  </div>
                </div>

                {/* Staggered container */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.06 },
                    },
                  }}
                  className="max-h-[22rem] overflow-y-auto pr-1.5 space-y-2.5
                    [&::-webkit-scrollbar]:w-1.5
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    [&::-webkit-scrollbar-thumb]:bg-[rgba(212,160,86,0.35)]
                    [&::-webkit-scrollbar-track]:bg-transparent
                    [scrollbar-width:thin]
                    [scrollbar-color:rgba(212,160,86,0.35)_transparent]"
                >
                  {sortedHours.map((hour) => {
                    const isToday = hour.day === today
                    return (
                      <motion.div
                        key={hour.id}
                        variants={{
                          hidden: { opacity: 0, y: 12 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        whileHover={!isToday ? { y: -2 } : undefined}
                        className={cn(
                          'relative flex items-center justify-between py-3 px-4 rounded-xl border transition-colors overflow-hidden'
                        )}
                        style={{
                          borderColor: isToday
                            ? 'rgba(212,160,86,0.55)'
                            : 'rgba(212,160,86,0.3)',
                          background: isToday
                            ? 'rgba(212,160,86,0.15)'
                            : 'rgba(255,255,255,0.015)',
                        }}
                        onMouseEnter={(e) => {
                          if (!isToday) {
                            e.currentTarget.style.borderColor = 'rgba(212,160,86,0.5)'
                            e.currentTarget.style.background = 'rgba(212,160,86,0.06)'
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isToday) {
                            e.currentTarget.style.borderColor = 'rgba(212,160,86,0.3)'
                            e.currentTarget.style.background = 'rgba(255,255,255,0.015)'
                          }
                        }}
                      >
                        {/* Today — gold gradient LEFT BORDER strip (4px) */}
                        {isToday && (
                          <div
                            aria-hidden
                            className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl shadow-[2px_0_8px_-2px_rgba(240,200,120,0.6)]"
                            style={{ background: GOLD_GRADIENT_V }}
                          />
                        )}

                        {/* Day name + Today badge */}
                        <span
                          className={cn(
                            'flex items-center gap-2 text-sm sm:text-base font-medium',
                            isToday ? 'pl-2' : ''
                          )}
                          style={{ color: '#f5e6c8' }}
                        >
                          {hour.day}
                          {isToday && (
                            <span
                              className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full shadow-sm"
                              style={{
                                background: GOLD_GRADIENT,
                                color: '#1a1208',
                              }}
                            >
                              {todayLabel || t.contact.today}
                            </span>
                          )}
                        </span>

                        {/* Hours or Closed */}
                        <span
                          className="text-sm sm:text-base font-semibold tabular-nums"
                          style={{
                            color: hour.closed ? '#ef4444' : '#f0c878',
                          }}
                        >
                          {hour.closed ? (
                            (closedLabel || t.contact.closed)
                          ) : (
                            <>
                              {hour.open}
                              <span
                                className="mx-1.5"
                                style={{ color: 'rgba(212,160,86,0.4)' }}
                              >
                                –
                              </span>
                              {hour.close}
                            </>
                          )}
                        </span>
                      </motion.div>
                    )
                  })}
                </motion.div>

                {/* Tip at bottom */}
                <div
                  className="mt-6 pt-5 border-t"
                  style={{ borderColor: 'rgba(212,160,86,0.2)' }}
                >
                  <p
                    className="text-xs leading-relaxed flex items-start gap-2"
                    style={{ color: '#d6d3d1' }}
                  >
                    <Scissors
                      className="h-4 w-4 mt-0.5 shrink-0"
                      style={{ color: '#f0c878' }}
                    />
                    <span>
                      <span className="font-semibold" style={{ color: '#f0c878' }}>
                        {tipLabel || t.contact.tip}
                      </span>{' '}
                      {tipText || t.contact.tipText}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
