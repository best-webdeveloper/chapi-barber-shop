'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Music2,
  ExternalLink,
  Youtube,
  Scissors,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useLanguage } from '@/hooks/use-language'
import type { Video } from '@/lib/types'

interface VideosProps {
  videos: Video[]
  title: string
  subtitle: string
  followText?: string
  shopTiktok?: string
}

/**
 * Extract TikTok video ID from a TikTok URL.
 */
function getTikTokId(url: string): string | null {
  const m = url.match(/\/video\/(\d+)/)
  return m ? m[1] : null
}

/**
 * Detect platform from URL.
 */
function detectPlatform(url: string): 'tiktok' | 'youtube' | 'instagram' | 'other' {
  if (url.includes('tiktok.com')) return 'tiktok'
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube'
  if (url.includes('instagram.com')) return 'instagram'
  return 'other'
}

export function Videos({ videos, title, subtitle, followText, shopTiktok }: VideosProps) {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [activeVideo, setActiveVideo] = useState<Video | null>(null)

  const goTo = useCallback(
    (dir: number) => {
      setActive((prev) => {
        const next = prev + dir
        if (next < 0) return videos.length - 1
        if (next >= videos.length) return 0
        return next
      })
    },
    [videos.length]
  )

  // Auto-slide every 6 seconds (pauses on hover)
  useEffect(() => {
    if (paused || videos.length <= 1) return
    const timer = setInterval(() => goTo(1), 6000)
    return () => clearInterval(timer)
  }, [goTo, paused, videos.length])

  if (!videos.length) return null

  return (
    <section
      id="videos"
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 20% 30%, #1a1208 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, #221a0e 0%, transparent 50%), linear-gradient(180deg, #0d0b09 0%, #14110d 100%)',
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(212,160,86,0.6), transparent)' }}
      />

      {/* Animated gold glow blobs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.18, 0.38, 0.18] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/5 h-[400px] w-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212,160,86,0.2), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.3, 0.12] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-1/4 right-1/5 h-[480px] w-[480px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(240,200,120,0.14), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Large rotating scissors decoration */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[12%] right-[6%] hidden lg:block pointer-events-none"
      >
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{ background: 'rgba(212,160,86,0.22)' }}
          />
          <div
            className="relative h-28 w-28 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(13,11,9,0.55)',
              border: '2px solid rgba(212,160,86,0.28)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <Scissors className="h-11 w-11" style={{ color: '#d4a056' }} />
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title with gold gradient text */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-4 justify-center"
          >
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
            <span
              className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase"
              style={{ color: '#f0c878' }}
            >
              {t.eyebrows.tiktok}
            </span>
            <span className="h-px w-8" style={{ background: 'rgba(212,160,86,0.6)' }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight"
            style={{
              background: 'linear-gradient(135deg, #fde8b8, #f0c878, #d4a056)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 12px rgba(212,160,86,0.3))',
            }}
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
              style={{ color: '#a8a29e' }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {/* 3D Carousel */}
        <div
          className="relative"
          style={{ perspective: '1400px' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative h-[560px] flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {videos.map((video, i) => {
                // Shortest-path normalization (fixes odd-length arrays)
                const total = videos.length
                let offset = i - active
                if (offset > total / 2) offset -= total
                if (offset < -total / 2) offset += total
                const isCenter = offset === 0
                const isVisible = Math.abs(offset) <= 1
                if (!isVisible) return null

                const platform = detectPlatform(video.url)
                const tiktokId = platform === 'tiktok' ? getTikTokId(video.url) : null
                const PlatformIcon =
                  platform === 'youtube' ? Youtube : platform === 'instagram' ? ExternalLink : Music2
                const platformLabel =
                  platform === 'youtube' ? 'YouTube' : platform === 'instagram' ? 'Instagram' : 'TikTok'
                const xOffset = offset === 0 ? 0 : offset < 0 ? -1 : 1

                return (
                  <motion.div
                    key={video.id}
                    layout
                    initial={{
                      opacity: 0,
                      scale: 0.6,
                      x: xOffset * 300,
                      rotateY: xOffset * -45,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    animate={{
                      opacity: isCenter ? 1 : 0.5,
                      scale: isCenter ? 1 : 0.82,
                      x: xOffset * 180,
                      rotateY: xOffset * -30,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.6,
                      x: xOffset * -300,
                      rotateY: xOffset * 45,
                    }}
                    transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="absolute w-[64%] sm:w-[300px] max-w-[320px]"
                    onClick={() => !isCenter && setActive(i)}
                  >
                    {/* Gold gradient border wrapper for center card */}
                    <div
                      className="rounded-2xl"
                      style={
                        isCenter
                          ? {
                              padding: '3px',
                              background: 'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
                              boxShadow:
                                '0 30px 80px rgba(0,0,0,0.65), 0 12px 40px rgba(212,160,86,0.4), inset 0 1px 0 rgba(255,232,180,0.3)',
                            }
                          : {
                              padding: '1px',
                              background: 'rgba(212,160,86,0.28)',
                              boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
                            }
                      }
                    >
                      <div
                        className="relative rounded-2xl overflow-hidden"
                        style={{ background: '#1a1208' }}
                      >
                        {/* Portrait 9/16 video container */}
                        <div className="relative aspect-[9/16] overflow-hidden">
                          {/* Background gradient */}
                          <div
                            className="absolute inset-0"
                            style={{ background: 'linear-gradient(135deg, #1a1208, #0d0b09)' }}
                          />

                          {/* Optional uploaded thumbnail — shown as the card
                              poster so the video has a real preview image even
                              before it's played. Sits above the gradient and
                              below the overlays so text stays readable. */}
                          {video.thumbnail && (
                            <img
                              src={video.thumbnail}
                              alt={video.caption || 'Video thumbnail'}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover"
                              onError={(e) => {
                                ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                              }}
                            />
                          )}

                          {/* Animated bronze glow inside card */}
                          <motion.div
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                            className="absolute inset-0"
                            style={{
                              background:
                                'radial-gradient(circle at 50% 35%, rgba(212,160,86,0.28), transparent 60%)',
                            }}
                          />

                          {/* Diagonal pattern overlay */}
                          <div
                            className="absolute inset-0 opacity-10"
                            style={{
                              backgroundImage:
                                'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.04) 20px, rgba(255,255,255,0.04) 21px)',
                            }}
                          />

                          {/* TikTok badge top-left */}
                          <div className="absolute top-3 left-3 z-20">
                            <span
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase"
                              style={{
                                background: 'rgba(13,11,9,0.85)',
                                color: '#f0d090',
                                border: '1px solid rgba(212,160,86,0.45)',
                                backdropFilter: 'blur(6px)',
                              }}
                            >
                              <Music2 className="h-3 w-3" />
                              {platformLabel}
                            </span>
                          </div>

                          {/* Center card: glowing play button (modal trigger) */}
                          {isCenter && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                if (platform === 'tiktok' && tiktokId) {
                                  setActiveVideo(video)
                                } else {
                                  window.open(video.url, '_blank', 'noopener,noreferrer')
                                }
                              }}
                              className="absolute inset-0 w-full h-full flex items-center justify-center cursor-pointer z-10"
                              aria-label={`Play ${video.caption || platformLabel}`}
                            >
                              <motion.div
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative h-16 w-16 rounded-full flex items-center justify-center"
                                style={{
                                  background: 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)',
                                  boxShadow:
                                    '0 8px 30px rgba(212,160,86,0.65), inset 0 1px 0 rgba(255,232,180,0.45)',
                                }}
                              >
                                {/* Pulsing ping ring */}
                                <span
                                  className="absolute inset-0 rounded-full animate-ping"
                                  style={{
                                    background: 'rgba(240,200,120,0.45)',
                                    animationDuration: '1.8s',
                                  }}
                                />
                                <Play
                                  className="h-7 w-7 ml-1 relative"
                                  style={{ color: '#1a1208', fill: '#1a1208' }}
                                />
                              </motion.div>
                            </button>
                          )}

                          {/* Side cards: subtle play indicator (click rotates to center, not modal) */}
                          {!isCenter && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                              <div
                                className="h-12 w-12 rounded-full flex items-center justify-center opacity-75"
                                style={{
                                  background: 'rgba(212,160,86,0.15)',
                                  border: '1px solid rgba(212,160,86,0.45)',
                                }}
                              >
                                <Play className="h-5 w-5 ml-0.5" style={{ color: '#f0c878' }} />
                              </div>
                            </div>
                          )}

                          {/* Caption */}
                          <div
                            className="absolute bottom-0 left-0 right-0 p-3 z-20"
                            style={{ background: 'linear-gradient(to top, #0d0b09 12%, transparent)' }}
                          >
                            <p
                              className="text-xs sm:text-sm font-medium line-clamp-2"
                              style={{ color: '#f5e6c8' }}
                            >
                              {video.caption || `Watch on ${platformLabel}`}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Navigation arrows — 44px gold-bordered glass circles */}
          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label="Previous video"
            className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center transition-all hover:scale-110"
            style={{
              height: '44px',
              width: '44px',
              background: 'rgba(13,11,9,0.8)',
              border: '1px solid rgba(212,160,86,0.45)',
              backdropFilter: 'blur(12px)',
              borderRadius: '9999px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
          >
            <ChevronLeft className="h-5 w-5" style={{ color: '#f0c878' }} />
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label="Next video"
            className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center transition-all hover:scale-110"
            style={{
              height: '44px',
              width: '44px',
              background: 'rgba(13,11,9,0.8)',
              border: '1px solid rgba(212,160,86,0.45)',
              backdropFilter: 'blur(12px)',
              borderRadius: '9999px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}
          >
            <ChevronRight className="h-5 w-5" style={{ color: '#f0c878' }} />
          </button>

          {/* Dots indicator (gold gradient active) */}
          <div className="flex justify-center gap-2.5 mt-6">
            {videos.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to video ${i + 1}`}
                className="rounded-full transition-all"
                style={
                  i === active
                    ? {
                        width: '2.75rem',
                        height: '0.625rem',
                        background: 'linear-gradient(to right, #f0c878, #d4a056)',
                        boxShadow: '0 0 12px rgba(212,160,86,0.55)',
                      }
                    : {
                        width: '0.625rem',
                        height: '0.625rem',
                        background: 'rgba(168,162,158,0.4)',
                      }
                }
              />
            ))}
          </div>

          {/* Swipe hint */}
          <p
            className="text-center text-[11px] mt-3 tracking-wider uppercase"
            style={{ color: '#78716c' }}
          >
            ← Tap arrows or side cards to explore →
          </p>
        </div>

        {/* CTA to TikTok */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href={shopTiktok || 'https://www.tiktok.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:scale-105"
            style={{
              background: 'rgba(212,160,86,0.12)',
              border: '1px solid rgba(212,160,86,0.4)',
              color: '#f0d090',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Music2 className="h-4 w-4" />
            {followText || 'Follow us on TikTok'}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>

      {/* TikTok embed modal */}
      {activeVideo && <TikTokModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  )
}

/**
 * Modal that loads the TikTok embed iframe.
 */
function TikTokModal({ video, onClose }: { video: Video; onClose: () => void }) {
  const tiktokId = getTikTokId(video.url)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[340px]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-10 right-0 h-9 w-9 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
          style={{ background: 'rgba(212,160,86,0.2)', border: '1px solid rgba(212,160,86,0.4)' }}
          aria-label="Close"
        >
          ✕
        </button>
        {tiktokId && (
          <blockquote
            className="tiktok-embed"
            cite={video.url}
            data-video-id={tiktokId}
            style={{ maxWidth: '100%', margin: 0 }}
          >
            <section />
          </blockquote>
        )}
        <TikTokScript />
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-medium text-sm"
          style={{ background: 'linear-gradient(135deg, #f0c878, #d4a056, #b8843a)', color: '#1a1208' }}
        >
          <ExternalLink className="h-4 w-4" />
          Open on TikTok
        </a>
      </motion.div>
    </motion.div>
  )
}

/**
 * Loads the TikTok embed script once.
 */
function TikTokScript() {
  useEffect(() => {
    if (document.getElementById('tiktok-embed-script')) return
    const s = document.createElement('script')
    s.id = 'tiktok-embed-script'
    s.src = 'https://www.tiktok.com/embed.js'
    s.async = true
    document.body.appendChild(s)
  }, [])
  return null
}
