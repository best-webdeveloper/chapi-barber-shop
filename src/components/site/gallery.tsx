'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn, Star, Grid3x3, LayoutGrid, ArrowRight, ArrowUpRight } from 'lucide-react'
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

// Number of images shown in the "all images" sub-view per page.
const ALL_PAGE_SIZE = 12

export function Gallery({ images, title, subtitle }: GalleryProps) {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  // `current` is the index of the image shown in the CENTRE of the 3D stack.
  const [current, setCurrent] = useState(0)
  // `showAll` opens the full-grid sub-view (modal overlay).
  const [showAll, setShowAll] = useState(false)
  const [allVisibleCount, setAllVisibleCount] = useState(ALL_PAGE_SIZE)

  const filtered = useMemo(
    () => (filter === 'featured' ? images.filter((i) => i.featured) : images),
    [images, filter]
  )
  const featuredCount = images.filter((i) => i.featured).length

  // Reset pagination + current index when the filter changes — done in the
  // handler (not an effect) to avoid cascading renders.
  const changeFilter = useCallback((next: Filter) => {
    setFilter(next)
    setCurrent(0)
    setAllVisibleCount(ALL_PAGE_SIZE)
  }, [])

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % filtered.length)
  }, [filtered.length])

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + filtered.length) % filtered.length)
  }, [filtered.length])

  // Lightbox keyboard nav
  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight')
        setActiveIndex((i) => (i === null ? i : (i + 1) % filtered.length))
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) =>
          i === null ? i : (i - 1 + filtered.length) % filtered.length
        )
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeIndex, filtered.length])

  // Lock body scroll when "all images" sub-view is open
  useEffect(() => {
    if (showAll) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [showAll])

  // Auto-advance the 3D stack every 5s (pauses when lightbox or all-view open)
  useEffect(() => {
    if (activeIndex !== null || showAll || filtered.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % filtered.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [activeIndex, showAll, filtered.length])

  if (!filtered.length) return null

  // The "all images" sub-view shows a paginated grid.
  const allVisible = filtered.slice(0, allVisibleCount)
  const allHasMore = allVisibleCount < filtered.length

  return (
    <section
      id="gallery"
      className="relative py-20 lg:py-28 texture-ambient overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 h-72 w-72 rounded-full bg-bronze/8 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 h-72 w-72 rounded-full bg-bronze/6 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading title={title} subtitle={subtitle} eyebrow={t.eyebrows.portfolio} light />

        {/* Filter tabs */}
        {featuredCount > 0 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {(
              [
                { key: 'all', label: `${t.gallery.allWork} (${images.length})` },
                { key: 'featured', label: `${t.gallery.featured} (${featuredCount})` },
              ] as { key: Filter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => changeFilter(tab.key)}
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

        {/* ============ 3D SLIDING STACK ============
            Layout (per spec):
              - MAIN image: centred, largest, full opacity
              - NEXT image: upper-RIGHT, smaller, rotated, semi-transparent
              - BEFORE (previous) image: lower-LEFT, smaller, rotated, semi-transparent
            The stack auto-advances every 5s. Clicking the centre opens the
            lightbox; clicking a side image navigates to it. */}
        {filtered.length > 0 && (
          <div className="mt-12 relative" style={{ perspective: '1400px' }}>
            <div className="relative h-[440px] sm:h-[520px] flex items-center justify-center">
              <AnimatePresence mode="popLayout">
                {filtered.map((img, i) => {
                  const offset = i - current
                  // Normalize to shortest path so the stack wraps cleanly
                  const total = filtered.length
                  let normOffset = offset
                  if (normOffset > total / 2) normOffset -= total
                  if (normOffset < -total / 2) normOffset += total

                  // Only render the 3 visible positions: before(-1), centre(0), next(+1)
                  const isCentre = normOffset === 0
                  const isBefore = normOffset === -1
                  const isNext = normOffset === 1
                  if (!isCentre && !isBefore && !isNext) return null

                  return (
                    <motion.div
                      key={img.id}
                      layout
                      initial={{
                        opacity: 0,
                        scale: 0.6,
                        x: isNext ? 300 : isBefore ? -300 : 0,
                        y: isNext ? -100 : isBefore ? 100 : 0,
                        rotateZ: isNext ? 12 : isBefore ? -12 : 0,
                        zIndex: isCentre ? 30 : 10,
                      }}
                      animate={{
                        opacity: isCentre ? 1 : 0.5,
                        scale: isCentre ? 1 : 0.68,
                        // NEXT → upper RIGHT; BEFORE → lower LEFT
                        x: isCentre ? 0 : isNext ? 180 : -180,
                        y: isCentre ? 0 : isNext ? -80 : 80,
                        rotateZ: isCentre ? 0 : isNext ? 10 : -10,
                        zIndex: isCentre ? 30 : 10,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.6,
                        x: isNext ? -300 : isBefore ? 300 : 0,
                        y: isNext ? 100 : isBefore ? -100 : 0,
                        rotateZ: isNext ? -12 : isBefore ? 12 : 0,
                      }}
                      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className={cn(
                        'absolute w-[80%] sm:w-[400px] max-w-md cursor-pointer',
                        isCentre ? 'card-premium' : ''
                      )}
                      onClick={() => {
                        if (isCentre) {
                          setActiveIndex(i)
                        } else if (isNext) {
                          next()
                        } else if (isBefore) {
                          prev()
                        }
                      }}
                    >
                      <div
                        className={cn(
                          'relative rounded-3xl overflow-hidden transition-all',
                          isCentre
                            ? 'shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_60px_rgba(212,160,86,0.15)]'
                            : 'shadow-2xl shadow-black/50'
                        )}
                      >
                        <div className="aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-3xl">
                          <img
                            src={img.url}
                            alt={img.caption || `Work ${i + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {/* Gradient overlay */}
                        <div
                          className={cn(
                            'absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/10 to-transparent transition-opacity',
                            isCentre ? 'opacity-80' : 'opacity-50'
                          )}
                        />

                        {/* Zoom icon on centre */}
                        {isCentre && (
                          <div className="absolute top-4 right-4 h-10 w-10 rounded-full glass-dark flex items-center justify-center">
                            <ZoomIn className="h-4 w-4 text-bronze" />
                          </div>
                        )}

                        {/* Featured badge on centre */}
                        {img.featured && isCentre && (
                          <div className="absolute top-4 left-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-dark text-[10px] font-bold tracking-wider text-bronze uppercase">
                              <Star className="h-2.5 w-2.5 fill-current" />
                              {t.gallery.featured}
                            </span>
                          </div>
                        )}

                        {/* Caption on centre */}
                        {img.caption && isCentre && (
                          <div className="absolute bottom-0 left-0 right-0 p-5">
                            <p className="text-sm font-medium text-stone-100">{img.caption}</p>
                          </div>
                        )}

                        {/* Position labels on side cards */}
                        {isNext && (
                          <div className="absolute top-4 left-4">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full glass-dark text-[9px] font-bold tracking-wider text-stone-300 uppercase">
                              <ArrowUpRight className="h-2.5 w-2.5" />
                              Next
                            </span>
                          </div>
                        )}
                        {isBefore && (
                          <div className="absolute bottom-4 right-4">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full glass-dark text-[9px] font-bold tracking-wider text-stone-300 uppercase">
                              <ArrowUpRight className="h-2.5 w-2.5 rotate-180" />
                              Previous
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-40 h-12 w-12 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze hover:scale-110 transition-all"
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={next}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-40 h-12 w-12 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze hover:scale-110 transition-all"
              aria-label="Next"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Dots + counter */}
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
            <p className="text-center text-xs text-stone-500 mt-2">
              {current + 1} / {filtered.length}
            </p>

            {/* "See More" button — opens the full-grid sub-view */}
            {filtered.length > 3 && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setShowAll(true)}
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-bronze text-charcoal-deep font-bold text-sm shadow-lg shadow-bronze/30 hover:scale-105 transition-transform"
                >
                  <Grid3x3 className="h-4 w-4" />
                  See All {filtered.length} Images
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ============ "ALL IMAGES" SUB-VIEW (full-screen modal) ============ */}
      <AnimatePresence>
        {showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-charcoal-deep/98 backdrop-blur-xl overflow-y-auto"
          >
            {/* Sub-view header */}
            <div className="sticky top-0 z-20 glass-dark border-b border-bronze/20 px-4 sm:px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-xl text-stone-50">
                  {filter === 'featured' ? t.gallery.featured : t.gallery.allWork}
                </h3>
                <p className="text-xs text-stone-400 mt-0.5">
                  {filtered.length} {filtered.length === 1 ? 'image' : 'images'}
                </p>
              </div>
              <button
                onClick={() => setShowAll(false)}
                className="h-11 w-11 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-100 hover:text-bronze hover:scale-110 transition-all"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Grid of all images */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {allVisible.map((img, i) => (
                  <motion.button
                    key={img.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.3) }}
                    onClick={() => {
                      setActiveIndex(i)
                      setShowAll(false)
                    }}
                    className="group relative overflow-hidden rounded-2xl cursor-pointer card-premium aspect-[4/5]"
                    aria-label={img.caption || `View work ${i + 1}`}
                  >
                    <img
                      src={img.url}
                      alt={img.caption || `Work ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/70 via-charcoal-deep/5 to-transparent pointer-events-none" />
                    <div className="absolute top-3 right-3 h-9 w-9 rounded-full glass-dark flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="h-4 w-4 text-bronze" />
                    </div>
                    {img.featured && (
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full glass-dark text-[9px] font-bold tracking-wider text-bronze uppercase border border-bronze/20">
                          <Star className="h-2.5 w-2.5 fill-current" />
                          {t.gallery.featured}
                        </span>
                      </div>
                    )}
                    {img.caption && (
                      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <p className="text-xs font-medium text-stone-100 line-clamp-2">
                          {img.caption}
                        </p>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Load more inside the sub-view */}
              {allHasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => setAllVisibleCount((c) => c + ALL_PAGE_SIZE)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-dark border border-bronze/30 text-bronze font-semibold text-sm hover:bg-bronze/10 transition-colors"
                  >
                    {t.gallery.loadMore || 'Load more'}
                    <span className="text-xs opacity-70">
                      ({allVisibleCount} / {filtered.length})
                    </span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ LIGHTBOX (single image zoom) ============ */}
      <AnimatePresence>
        {activeIndex !== null && filtered[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal-deep/95 backdrop-blur-xl"
            onClick={() => setActiveIndex(null)}
          >
            <button
              onClick={() => setActiveIndex(null)}
              className="absolute top-6 right-6 h-12 w-12 rounded-full glass-dark flex items-center justify-center text-stone-100 hover:text-bronze hover:scale-110 transition-all z-10"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setActiveIndex((i) =>
                  i === null ? i : (i - 1 + filtered.length) % filtered.length
                )
              }}
              className="absolute left-4 sm:left-8 h-12 w-12 rounded-full glass-dark flex items-center justify-center text-stone-100 hover:text-bronze hover:scale-110 transition-all z-10"
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[activeIndex].url}
                alt={filtered[activeIndex].caption || 'Gallery'}
                className="w-full h-full object-contain rounded-2xl"
              />
              {filtered[activeIndex].caption && (
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal-deep via-charcoal-deep/80 to-transparent rounded-b-2xl">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-lg font-display text-stone-100">
                        {filtered[activeIndex].caption}
                      </p>
                      <p className="text-sm text-stone-400 mt-1">
                        {activeIndex + 1} / {filtered.length}
                      </p>
                    </div>
                    <ShareButtons
                      imageUrl={filtered[activeIndex].url}
                      caption={filtered[activeIndex].caption || undefined}
                    />
                  </div>
                </div>
              )}
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setActiveIndex((i) =>
                  i === null ? i : (i + 1) % filtered.length
                )
              }}
              className="absolute right-4 sm:right-8 h-12 w-12 rounded-full glass-dark flex items-center justify-center text-stone-100 hover:text-bronze hover:scale-110 transition-all z-10"
              aria-label="Next"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
