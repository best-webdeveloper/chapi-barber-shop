'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  LogOut,
  Settings,
  User,
  Images,
  Star,
  Video,
  Scissors,
  Sparkles,
  MessageSquare,
  Clock,
  HelpCircle,
  CalendarCheck,
  Users,
  Tag,
  Inbox,
  GitCompare,
  Trophy,
  Loader2,
  Download,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { logout } from '@/lib/admin-api'
import type { SiteContent } from '@/lib/types'
import { SettingsEditor } from './editors/settings-editor'
import { OwnerEditor } from './editors/owner-editor'
import { ListEditor } from './editors/list-editor'
import { BookingsEditor } from './editors/bookings-editor'
import { ReviewsEditor } from './editors/reviews-editor'
import {
  galleryApi,
  celebritiesApi,
  videosApi,
  servicesApi,
  amenitiesApi,
  testimonialsApi,
  hoursApi,
  faqsApi,
  barbersApi,
  offersApi,
  transformationsApi,
  achievementsApi,
} from '@/lib/admin-api'

interface AdminPanelProps {
  open: boolean
  onClose: () => void
  content: SiteContent | null
  onContentChanged: () => void
  onLogout: () => void
}

type Tab =
  | 'settings'
  | 'owner'
  | 'gallery'
  | 'celebrities'
  | 'videos'
  | 'services'
  | 'amenities'
  | 'testimonials'
  | 'hours'
  | 'faqs'
  | 'bookings'
  | 'barbers'
  | 'offers'
  | 'reviews'
  | 'transformations'
  | 'achievements'

const tabs: { id: Tab; label: string; icon: typeof Settings }[] = [
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { id: 'reviews', label: 'Reviews', icon: Inbox },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'transformations', label: 'Transformations', icon: GitCompare },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'owner', label: 'Owner', icon: User },
  { id: 'barbers', label: 'Team', icon: Users },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'celebrities', label: 'Celebrities', icon: Star },
  { id: 'videos', label: 'Videos', icon: Video },
  { id: 'services', label: 'Services', icon: Scissors },
  { id: 'amenities', label: 'Amenities', icon: Sparkles },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'hours', label: 'Hours', icon: Clock },
]

export function AdminPanel({
  open,
  onClose,
  content,
  onContentChanged,
  onLogout,
}: AdminPanelProps) {
  const [tab, setTab] = useState<Tab>('bookings')
  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [pendingCount, setPendingCount] = useState(0)
  const [pendingReviewsCount, setPendingReviewsCount] = useState(0)

  // Fetch pending bookings + reviews count when panel opens
  useEffect(() => {
    if (!open) return
    let active = true
    ;(async () => {
      try {
        const [bookRes, revRes] = await Promise.all([
          fetch('/api/admin/bookings?status=pending', { cache: 'no-store' }),
          fetch('/api/admin/reviews?status=pending', { cache: 'no-store' }),
        ])
        if (bookRes.ok) {
          const data = await bookRes.json()
          if (active && data.bookings) {
            setPendingCount(data.bookings.length)
            if (data.bookings.length > 0) {
              toast.info(`${data.bookings.length} pending booking${data.bookings.length !== 1 ? 's' : ''} waiting`, {
                description: 'Review them in the Bookings tab',
              })
            }
          }
        }
        if (revRes.ok) {
          const data = await revRes.json()
          if (active && data.reviews) {
            setPendingReviewsCount(data.reviews.length)
          }
        }
      } catch {
        // ignore
      }
    })()
    return () => { active = false }
  }, [open])

  // Download the source ZIP — triggered by the button OR Ctrl+Shift+S.
  // Hits /api/admin/source which dynamically zips the current project source
  // (always up-to-date with the running code, including admin edits).
  // Uses a robust two-step approach: try fetch+blob first, fall back to a
  // direct navigated download if fetch fails (e.g. network hiccup).
  const handleDownloadSource = async () => {
    toast.loading('Bundling source ZIP...', { id: 'src-download' })
    try {
      const res = await fetch('/api/admin/source', { cache: 'no-store' })
      if (!res.ok) {
        const msg = res.status === 401 ? 'Session expired — please log in again' : `Download failed (HTTP ${res.status})`
        throw new Error(msg)
      }
      // Check we actually got ZIP data, not an error page
      const contentType = res.headers.get('content-type') || ''
      if (!contentType.includes('application/zip') && !contentType.includes('octet-stream')) {
        // Might be a JSON error response
        try {
          const data = await res.json()
          throw new Error(data.error || 'Server returned an unexpected response')
        } catch {
          throw new Error('Server did not return a ZIP file')
        }
      }
      const blob = await res.blob()
      if (blob.size === 0) {
        throw new Error('Downloaded file is empty')
      }
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'chapi-source.zip'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      // Revoke after a short delay to ensure the download has started
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      toast.success('Source ZIP downloaded', {
        id: 'src-download',
        description: `${(blob.size / 1024 / 1024).toFixed(1)} MB — chapi-source.zip`,
      })
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : 'Download failed'
      // If fetch failed with a network error, fall back to a direct
      // navigation download (the browser will send the auth cookie automatically).
      if (errMsg.includes('Failed to fetch') || errMsg.includes('NetworkError') || errMsg.includes('network')) {
        toast.loading('Retrying with direct download...', { id: 'src-download' })
        // Create a hidden iframe so the browser downloads the file instead
        // of navigating away from the page.
        const iframe = document.createElement('iframe')
        iframe.style.display = 'none'
        iframe.src = '/api/admin/source'
        document.body.appendChild(iframe)
        // Clean up the iframe after 30 seconds (the download should have
        // started by then).
        setTimeout(() => {
          if (iframe.parentNode) document.body.removeChild(iframe)
        }, 30000)
        toast.success('Download started', {
          id: 'src-download',
          description: 'chapi-source.zip — check your downloads folder',
        })
      } else {
        toast.error(errMsg, { id: 'src-download' })
      }
    }
  }

  // Keyboard shortcut: Ctrl+Shift+S → download source ZIP (only while admin open)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'S' || e.key === 's')) {
        e.preventDefault()
        handleDownloadSource()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Logged out')
      onLogout()
    } catch {
      toast.error('Logout failed')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] bg-charcoal-deep"
        >
          {/* Header */}
          <header className="absolute top-0 left-0 right-0 h-16 glass-dark border-b border-white/10 flex items-center justify-between px-4 sm:px-6 z-20">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileSidebar((v) => !v)}
                className="lg:hidden h-9 w-9 rounded-lg bg-white/5 flex items-center justify-center text-stone-300"
              >
                <Settings className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-bronze/15 border border-bronze/30 flex items-center justify-center">
                  <Scissors className="h-4 w-4 text-bronze" />
                </div>
                <div>
                  <p className="font-display font-bold text-stone-50 text-sm leading-none">
                    Chapi Admin
                  </p>
                  <p className="text-[10px] text-stone-500 tracking-wide">
                    Content Management
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownloadSource}
                size="sm"
                variant="ghost"
                title="Download source ZIP (Ctrl+Shift+S)"
                className="text-stone-400 hover:text-bronze"
              >
                <Download className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Source</span>
                <kbd className="hidden md:inline ml-1.5 px-1 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-stone-500 font-mono">
                  ⌃⇧S
                </kbd>
              </Button>
              <Button
                onClick={handleLogout}
                size="sm"
                variant="ghost"
                className="text-stone-400 hover:text-red-400"
              >
                <LogOut className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
              <button
                onClick={onClose}
                className="h-9 w-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-stone-300 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Sidebar + Content */}
          <div className="absolute top-16 left-0 right-0 bottom-0 flex">
            {/* Sidebar */}
            <AnimatePresence>
              {(mobileSidebar || typeof window !== 'undefined') && (
                <motion.aside
                  initial={{ x: -300 }}
                  animate={{ x: 0 }}
                  exit={{ x: -300 }}
                  transition={{ type: 'spring', damping: 28, stiffness: 240 }}
                  className={cn(
                    'z-30 w-64 glass-dark border-r border-white/10 overflow-y-auto no-scrollbar shrink-0',
                    'fixed lg:static top-16 bottom-0',
                    mobileSidebar ? 'block' : 'hidden lg:block'
                  )}
                >
                  <nav className="p-4 space-y-1">
                    {tabs.map((t) => {
                      const Icon = t.icon
                      const isActive = tab === t.id
                      const badgeCount =
                        t.id === 'bookings' ? pendingCount :
                        t.id === 'reviews' ? pendingReviewsCount : 0
                      const showBadge = badgeCount > 0
                      return (
                        <button
                          key={t.id}
                          onClick={() => {
                            setTab(t.id)
                            setMobileSidebar(false)
                          }}
                          className={cn(
                            'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                            isActive
                              ? 'bg-bronze/15 text-bronze border border-bronze/30'
                              : 'text-stone-400 hover:text-stone-200 hover:bg-white/5 border border-transparent'
                          )}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          {t.label}
                          {showBadge && (
                            <span className="ml-auto inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-amber-500 text-charcoal-deep text-[10px] font-bold">
                              {badgeCount}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </nav>
                </motion.aside>
              )}
            </AnimatePresence>

            {/* Mobile sidebar overlay */}
            {mobileSidebar && (
              <div
                className="fixed inset-0 top-16 z-20 bg-charcoal-deep/60 lg:hidden"
                onClick={() => setMobileSidebar(false)}
              />
            )}

            {/* Content area */}
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              <div className="max-w-4xl mx-auto">
                {!content ? (
                  <div className="flex items-center justify-center py-32">
                    <Loader2 className="h-8 w-8 text-bronze animate-spin" />
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h2 className="font-display font-bold text-2xl text-stone-50">
                        {tabs.find((t) => t.id === tab)?.label}
                      </h2>
                      <p className="text-sm text-stone-500 mt-1">
                        Edit your website content. Changes go live immediately.
                      </p>
                    </div>

                    {tab === 'settings' && (
                      <SettingsEditor
                        settings={content.settings}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'bookings' && (
                      <BookingsEditor />
                    )}

                    {tab === 'reviews' && (
                      <ReviewsEditor />
                    )}

                    {tab === 'owner' && (
                      <OwnerEditor
                        owner={content.owner}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'gallery' && (
                      <ListEditor
                        items={content.gallery}
                        api={galleryApi}
                        itemName="Image"
                        newItemDefaults={{
                          url: '',
                          caption: '',
                          featured: false,
                        }}
                        renderPreview={(item) =>
                          item.caption || 'Gallery image'
                        }
                        fields={[
                          { key: 'url', label: 'Image', type: 'image', full: true },
                          { key: 'caption', label: 'Caption', full: true },
                          { key: 'order', label: 'Order', type: 'number' },
                          { key: 'featured', label: 'Featured', type: 'checkbox' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'celebrities' && (
                      <ListEditor
                        items={content.celebrities}
                        api={celebritiesApi}
                        itemName="Celebrity"
                        newItemDefaults={{
                          name: '',
                          role: 'Celebrity Client',
                          image: '',
                        }}
                        renderPreview={(item) => item.name}
                        fields={[
                          { key: 'name', label: 'Name', full: true },
                          { key: 'role', label: 'Role / Title' },
                          { key: 'image', label: 'Image', type: 'image', full: true },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'videos' && (
                      <ListEditor
                        items={content.videos}
                        api={videosApi}
                        itemName="Video"
                        newItemDefaults={{
                          url: '',
                          platform: 'tiktok',
                          caption: '',
                          thumbnail: '',
                        }}
                        renderPreview={(item) => item.caption || 'Video'}
                        fields={[
                          { key: 'url', label: 'Video URL', type: 'url', full: true },
                          { key: 'thumbnail', label: 'Thumbnail Image (optional)', type: 'image', full: true },
                          { key: 'caption', label: 'Caption', full: true },
                          { key: 'platform', label: 'Platform' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'services' && (
                      <ListEditor
                        items={content.services}
                        api={servicesApi}
                        itemName="Service"
                        newItemDefaults={{
                          name: '',
                          description: '',
                          priceFrom: 200,
                          priceTo: 400,
                          icon: 'scissors',
                          featured: false,
                        }}
                        renderPreview={(item) => item.name}
                        fields={[
                          { key: 'name', label: 'Name', full: true },
                          { key: 'description', label: 'Description', type: 'textarea', full: true },
                          { key: 'priceFrom', label: 'Price From (birr)', type: 'number' },
                          { key: 'priceTo', label: 'Price To (birr)', type: 'number' },
                          { key: 'icon', label: 'Icon (crown/scissors/baby)' },
                          { key: 'featured', label: 'Featured', type: 'checkbox' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'amenities' && (
                      <ListEditor
                        items={content.amenities}
                        api={amenitiesApi}
                        itemName="Amenity"
                        newItemDefaults={{
                          title: '',
                          description: '',
                          icon: 'sparkles',
                        }}
                        renderPreview={(item) => item.title}
                        fields={[
                          { key: 'title', label: 'Title', full: true },
                          { key: 'description', label: 'Description', type: 'textarea', full: true },
                          { key: 'icon', label: 'Icon (pool/gamepad/smile/armchair/sparkles)' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'testimonials' && (
                      <ListEditor
                        items={content.testimonials}
                        api={testimonialsApi}
                        itemName="Testimonial"
                        newItemDefaults={{
                          name: '',
                          role: '',
                          content: '',
                          rating: 5,
                        }}
                        renderPreview={(item) => item.name}
                        fields={[
                          { key: 'name', label: 'Name' },
                          { key: 'role', label: 'Role / Title' },
                          { key: 'content', label: 'Review', type: 'textarea', full: true },
                          { key: 'rating', label: 'Rating (1-5)', type: 'number' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'hours' && (
                      <ListEditor
                        items={content.openingHours}
                        api={hoursApi}
                        itemName="Day"
                        newItemDefaults={{
                          day: '',
                          open: '09:00',
                          close: '20:00',
                          closed: false,
                        }}
                        renderPreview={(item) => item.day}
                        fields={[
                          { key: 'day', label: 'Day' },
                          { key: 'open', label: 'Open' },
                          { key: 'close', label: 'Close' },
                          { key: 'closed', label: 'Closed', type: 'checkbox' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'faqs' && (
                      <ListEditor
                        items={content.faqs}
                        api={faqsApi}
                        itemName="FAQ"
                        newItemDefaults={{
                          question: '',
                          answer: '',
                        }}
                        renderPreview={(item) => item.question}
                        fields={[
                          { key: 'question', label: 'Question', full: true },
                          { key: 'answer', label: 'Answer', type: 'textarea', full: true },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'barbers' && (
                      <ListEditor
                        items={content.barbers}
                        api={barbersApi}
                        itemName="Barber"
                        newItemDefaults={{
                          name: '',
                          role: 'Barber',
                          image: '',
                          bio: '',
                          specialties: '',
                          experience: '',
                          instagram: '',
                          featured: false,
                        }}
                        renderPreview={(item) => item.name}
                        fields={[
                          { key: 'name', label: 'Name', full: true },
                          { key: 'role', label: 'Role / Title' },
                          { key: 'image', label: 'Photo', type: 'image', full: true },
                          { key: 'bio', label: 'Bio', type: 'textarea', full: true },
                          { key: 'specialties', label: 'Specialties', full: true },
                          { key: 'experience', label: 'Experience (e.g. 5 years)' },
                          { key: 'instagram', label: 'Instagram URL', full: true },
                          { key: 'featured', label: 'Featured (Master)', type: 'checkbox' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'offers' && (
                      <ListEditor
                        items={content.offers}
                        api={offersApi}
                        itemName="Offer"
                        newItemDefaults={{
                          title: '',
                          description: '',
                          badge: '',
                          icon: 'tag',
                          active: true,
                        }}
                        renderPreview={(item) => item.title}
                        fields={[
                          { key: 'title', label: 'Title', full: true },
                          { key: 'description', label: 'Description', type: 'textarea', full: true },
                          { key: 'badge', label: 'Badge (e.g. 10% OFF)' },
                          { key: 'icon', label: 'Icon (gift/users/crown/tag/sparkles/star)' },
                          { key: 'active', label: 'Active', type: 'checkbox' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'transformations' && (
                      <ListEditor
                        items={content.transformations}
                        api={transformationsApi}
                        itemName="Transformation"
                        newItemDefaults={{
                          before: '',
                          after: '',
                          label: '',
                          active: true,
                        }}
                        renderPreview={(item) => item.label}
                        fields={[
                          { key: 'label', label: 'Label (e.g. Sharp Fade)', full: true },
                          { key: 'before', label: 'Before Image', type: 'image', full: true },
                          { key: 'after', label: 'After Image', type: 'image', full: true },
                          { key: 'active', label: 'Active', type: 'checkbox' },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}

                    {tab === 'achievements' && (
                      <ListEditor
                        items={content.achievements}
                        api={achievementsApi}
                        itemName="Achievement"
                        newItemDefaults={{
                          title: '',
                          value: '',
                          description: '',
                          icon: 'award',
                          color: 'bronze',
                        }}
                        renderPreview={(item) => `${item.title} (${item.value})`}
                        fields={[
                          { key: 'title', label: 'Title', full: true },
                          { key: 'value', label: 'Value (e.g. 12K+)' },
                          { key: 'icon', label: 'Icon (award/users/star/heart/scissors/trending/trophy/zap)' },
                          { key: 'color', label: 'Color (bronze)' },
                          { key: 'description', label: 'Description (shown on flip)', type: 'textarea', full: true },
                          { key: 'order', label: 'Order', type: 'number' },
                        ]}
                        onChange={onContentChanged}
                      />
                    )}
                  </>
                )}
              </div>
            </main>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
