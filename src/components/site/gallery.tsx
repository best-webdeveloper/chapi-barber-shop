'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn, Star, Share2 } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { ShareButtons } from './share-buttons'
import { useLanguage } from '@/hooks/use-language'
import type { GalleryImage } from '@/lib/types'
import { cn } from '@/lib/utils'

interface GalleryProps {
  images: GalleryImage[]
  title: string
  subtitle: string
}

type Filter = 'all' | 'featured'

export function Gallery({ images, title, subtitle }: GalleryProps) {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [current, setCurrent] = useState(0)

  const filtered = filter === 'featured' ? images.filter((i) => i.featured) : images
  const featuredCount = images.filter((i) => i.featured).length

  const next = useCallback(() => setCurrent((c) => (c + 1) % filtered.length), [filtered.length])
  const prev = useCallback(() => setCurrent((c) => (c - 1 + filtered.length) % filtered.length), [filtered.length])

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? i : (i + 1) % filtered.length))
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeIndex, filtered.length])

  if (!filtered.length) return null

  return (
    <section
      id="gallery"
      className="relative py-20 lg:py-28 texture-ambient overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 h-72 w-72 rounded-full bg-bronze/8 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.portfolio} light />

        {/* Filter tabs */}
        {featuredCount > 0 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {([
              { key: 'all', label: `${t.gallery.allWork} (${images.length})` },
              { key: 'featured', label: `${t.gallery.featured} (${featuredCount})` },
            ] as { key: Filter; label: string }[]).map((tab) => (
              <button
                key={tab.key}
                onClick={() => { setFilter(tab.key); setCurrent(0) }}
                className={cn(
                  'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all border',
                  filter === tab.key
                    ? 'bg-bronze text-charcoal-deep border-bronze shadow-lg shadow-bronze/20'
                    : 'glass-dark text-stone-300 border-white/10 hover:border-bronze/30 hover:text-bronze'
                )}
              >
                {tab.key === 'featured' && <Star className="h-3.5 w-3.5 fill-current" />}
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* 3D Stacked Carousel */}
        <div className="mt-12 relative" style={{ perspective: '1400px' }}>
          <div className="relative h-[400px] sm:h-[500px] flex items-center justify-center">
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => {
                const offset = i - current
                const normalizedOffset = ((offset + filtered.length / 2) % filtered.length) - Math.floor(filtered.length / 2)
                const isCenter = normalizedOffset === 0
                const isPrev = normalizedOffset === -1
                const isNext = normalizedOffset === 1
                const isVisible = Math.abs(normalizedOffset) <= 2

                if (!isVisible) return null

                return (
                  <motion.div
                    key={img.id}
                    layout
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{
                      opacity: isCenter ? 1 : isPrev || isNext ? 0.5 : 0.2,
                      scale: isCenter ? 1 : isPrev || isNext ? 0.7 : 0.5,
                      x: normalizedOffset * (typeof window !== 'undefined' && window.innerWidth < 640 ? 100 : 200),
                      y: isPrev ? 60 : isNext ? -60 : 0,
                      rotateZ: isPrev ? -8 : isNext ? 8 : 0,
                      zIndex: 20 - Math.abs(normalizedOffset),
                    }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ type: 'spring', damping: 26, stiffness: 300 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="absolute w-[78%] sm:w-[420px] max-w-md"
                    onClick={() => {
                      if (isCenter) setActiveIndex(i)
                      else if (isNext) next()
                      else if (isPrev) prev()
                      else setActiveIndex(i)
                    }}
                  >
                    <div className={cn(
                      'relative rounded-3xl overflow-hidden cursor-pointer transition-all',
                      isCenter ? 'card-premium' : ''
                    )}>
                      <div className="aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-3xl">
                        <img
                          src={img.url}
                          alt={img.caption || `Work ${i + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Overlay */}
                      <div className={cn(
                        'absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/10 to-transparent transition-opacity',
                        isCenter ? 'opacity-80' : 'opacity-60'
                      )} />

                      {/* Zoom icon */}
                      {isCenter && (
                        <div className="absolute top-4 right-4 h-10 w-10 rounded-full glass-dark flex items-center justify-center">
                          <ZoomIn className="h-4 w-4 text-bronze" />
                        </div>
                      )}

                      {/* Featured badge */}
                      {img.featured && isCenter && (
                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-dark text-[10px] font-bold tracking-wider text-bronze uppercase">
                            <Star className="h-2.5 w-2.5 fill-current" />
                            {t.gallery.featured}
                          </span>
                        </div>
                      )}

                      {/* Caption */}
                      {img.caption && isCenter && (
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <p className="text-sm font-medium text-stone-100">{img.caption}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <button
            onClick={prev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 h-11 w-11 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze hover:scale-110 transition-all"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 h-11 w-11 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze hover:scale-110 transition-all"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-4">
            {filtered.slice(0, 12).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  i === current ? 'w-6 bg-bronze' : 'w-1.5 bg-stone-700 hover:bg-stone-500'
                )}
              />
            ))}
          </div>
          <p className="text-center text-xs text-stone-500 mt-2">{current + 1} / {filtered.length}</p>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && filtered[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal-deep/95 backdrop-blur-xl"
            onClick={() => setActiveIndex(null)}
          >
            <button onClick={() => setActiveIndex(null)} className="absolute top-6 right-6 h-12 w-12 rounded-full glass-dark flex items-center justify-center text-stone-100 hover:text-bronze hover:scale-110 transition-all z-10">
              <X className="h-6 w-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setActiveIndex((i) => i === null ? i : (i - 1 + filtered.length) % filtered.length) }} className="absolute left-4 sm:left-8 h-12 w-12 rounded-full glass-dark flex items-center justify-center text-stone-100 hover:text-bronze hover:scale-110 transition-all z-10">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={filtered[activeIndex].url} alt={filtered[activeIndex].caption || 'Gallery'} className="w-full h-full object-contain rounded-2xl" />
              {filtered[activeIndex].caption && (
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/80 to-transparent rounded-b-2xl">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-lg font-display text-stone-100">{filtered[activeIndex].caption}</p>
                      <p className="text-sm text-stone-400 mt-1">{activeIndex + 1} / {filtered.length}</p>
                    </div>
                    <ShareButtons imageUrl={filtered[activeIndex].url} caption={filtered[activeIndex].caption || undefined} />
                  </div>
                </div>
              )}
            </motion.div>
            <button onClick={(e) => { e.stopPropagation(); setActiveIndex((i) => i === null ? i : (i + 1) % filtered.length) }} className="absolute right-4 sm:right-8 h-12 w-12 rounded-full glass-dark flex items-center justify-center text-stone-100 hover:text-bronze hover:scale-110 transition-all z-10">
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
