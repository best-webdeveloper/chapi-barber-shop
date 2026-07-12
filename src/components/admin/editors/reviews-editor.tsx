'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  Star,
  Trash2,
  Loader2,
  Inbox,
  Check,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  User,
  Calendar,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface AdminReview {
  id: string
  name: string
  role: string | null
  content: string
  rating: number
  status: string
  createdAt: string
}

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof Inbox }> = {
  pending: { label: 'Pending', color: 'text-amber-300', bg: 'bg-amber-500/15 border-amber-500/30', icon: Clock },
  approved: { label: 'Approved', color: 'text-green-300', bg: 'bg-green-500/15 border-green-500/30', icon: CheckCircle2 },
  rejected: { label: 'Rejected', color: 'text-red-300', bg: 'bg-red-500/15 border-red-500/30', icon: XCircle },
}

export function ReviewsEditor() {
  const [reviews, setReviews] = useState<AdminReview[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/reviews?status=${filter}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setReviews(data.reviews)
    } catch {
      toast.error('Failed to load reviews')
    } finally {
      setLoading(false)
    }
  }, [filter])

  useEffect(() => {
    fetchReviews()
  }, [fetchReviews])

  const handleAction = async (id: string, action: 'approve' | 'reject' | 'pending') => {
    setUpdatingId(id)
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      })
      if (!res.ok) throw new Error('Action failed')
      const data = await res.json()
      if (action === 'approve') {
        toast.success(data.promoted ? 'Review approved & published to testimonials!' : 'Review approved')
      } else if (action === 'reject') {
        toast.success('Review rejected')
      } else {
        toast.success('Review moved to pending')
      }
      fetchReviews()
    } catch {
      toast.error('Failed to update review')
    } finally {
      setUpdatingId(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this review permanently?')) return
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Delete failed')
      toast.success('Review deleted')
      fetchReviews()
    } catch {
      toast.error('Failed to delete')
    }
  }

  const formatDate = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const filters = ['all', 'pending', 'approved', 'rejected']
  const counts: Record<string, number> = { all: reviews.length }
  for (const r of reviews) {
    counts[r.status] = (counts[r.status] || 0) + 1
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-stone-400">
        Customer-submitted reviews. Approve to publish them to the testimonials section.
      </p>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-white/5 border border-white/10 w-fit">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize',
              filter === f
                ? 'bg-bronze/20 text-bronze'
                : 'text-stone-400 hover:text-stone-200'
            )}
          >
            {f}
            {counts[f] ? <span className="ml-1.5 opacity-60">({counts[f]})</span> : ''}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 text-bronze animate-spin" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Inbox className="h-12 w-12 text-stone-700 mb-3" />
          <p className="text-stone-500 text-sm">No reviews yet</p>
          <p className="text-stone-600 text-xs mt-1">
            Customer reviews submitted via the website will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review, i) => {
            const status = statusConfig[review.status] || statusConfig.pending
            const StatusIcon = status.icon
            const isUpdating = updatingId === review.id
            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-bronze/20 transition-colors"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-charcoal to-charcoal-deep flex items-center justify-center text-bronze font-display font-bold shrink-0">
                      {review.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-stone-100 truncate flex items-center gap-1.5">
                        <User className="h-3 w-3 text-stone-500" />
                        {review.name}
                      </p>
                      <p className="text-xs text-stone-500 flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(review.createdAt)}
                      </p>
                    </div>
                  </div>
                  <span className={cn('inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border shrink-0', status.bg, status.color)}>
                    <StatusIcon className="h-3 w-3" />
                    {status.label}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      className={cn(
                        'h-3.5 w-3.5',
                        si < review.rating ? 'text-bronze fill-bronze' : 'text-stone-700'
                      )}
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-sm text-stone-300 leading-relaxed italic">
                  &ldquo;{review.content}&rdquo;
                </p>

                {review.role && (
                  <p className="mt-2 text-xs text-stone-500">— {review.role}</p>
                )}

                {/* Actions */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 flex-wrap">
                  {isUpdating ? (
                    <Loader2 className="h-4 w-4 text-bronze animate-spin" />
                  ) : (
                    <>
                      {review.status !== 'approved' && (
                        <Button
                          onClick={() => handleAction(review.id, 'approve')}
                          size="sm"
                          className="bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/30 h-8 text-xs"
                        >
                          <Check className="h-3.5 w-3.5 mr-1" />
                          Approve & Publish
                        </Button>
                      )}
                      {review.status !== 'rejected' && (
                        <Button
                          onClick={() => handleAction(review.id, 'reject')}
                          size="sm"
                          variant="ghost"
                          className="text-stone-400 hover:text-red-400 h-8 text-xs"
                        >
                          <X className="h-3.5 w-3.5 mr-1" />
                          Reject
                        </Button>
                      )}
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="ml-auto h-8 w-8 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center text-stone-400 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
