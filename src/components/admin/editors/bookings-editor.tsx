'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  Phone,
  Calendar,
  Clock,
  MessageSquare,
  Trash2,
  Loader2,
  Inbox,
  CheckCircle2,
  XCircle,
  Check,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import type { Booking } from '@/lib/types'

interface BookingsEditorProps {
  onRefresh?: () => void
}

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof Inbox }> = {
  pending: { label: 'Pending', color: 'text-amber-300', bg: 'bg-amber-500/15 border-amber-500/30', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'text-blue-300', bg: 'bg-blue-500/15 border-blue-500/30', icon: CheckCircle2 },
  completed: { label: 'Completed', color: 'text-green-300', bg: 'bg-green-500/15 border-green-500/30', icon: Check },
  cancelled: { label: 'Cancelled', color: 'text-red-300', bg: 'bg-red-500/15 border-red-500/30', icon: XCircle },
}

export function BookingsEditor({}: BookingsEditorProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const fetchBookings = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/bookings?status=${filter}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setBookings(data.bookings)
    } catch {
      toast.error('Failed to load bookings')
    } finally {
      setLoading(false)
    }
  }, [filter])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  const updateStatus = async (id: string, status: string) => {
    setUpdatingId(id)
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      })
      if (!res.ok) throw new Error('Update failed')
      toast.success(`Marked as ${statusConfig[status]?.label || status}`)
      fetchBookings()
    } catch {
      toast.error('Failed to update')
    } finally {
      setUpdatingId(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this booking permanently?')) return
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Delete failed')
      toast.success('Booking deleted')
      fetchBookings()
    } catch {
      toast.error('Failed to delete')
    }
  }

  const formatDate = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
      ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  }

  const filters = ['all', 'pending', 'confirmed', 'completed', 'cancelled']
  const counts: Record<string, number> = { all: bookings.length }
  for (const b of bookings) {
    counts[b.status] = (counts[b.status] || 0) + 1
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-sm text-stone-400">
          {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
        </p>
      </div>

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

      {/* Bookings list */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 text-bronze animate-spin" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Inbox className="h-12 w-12 text-stone-700 mb-3" />
          <p className="text-stone-500 text-sm">No bookings yet</p>
          <p className="text-stone-600 text-xs mt-1">
            Booking requests from the website will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking, i) => {
            const status = statusConfig[booking.status] || statusConfig.pending
            const StatusIcon = status.icon
            const isUpdating = updatingId === booking.id
            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-bronze/20 transition-colors"
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-charcoal to-charcoal-deep flex items-center justify-center text-bronze font-display font-bold shrink-0">
                      {booking.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-stone-100 truncate flex items-center gap-1.5">
                        <User className="h-3 w-3 text-stone-500" />
                        {booking.name}
                      </p>
                      <p className="text-xs text-stone-500">{formatDate(booking.createdAt)}</p>
                    </div>
                  </div>
                  <span className={cn('inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border shrink-0', status.bg, status.color)}>
                    <StatusIcon className="h-3 w-3" />
                    {status.label}
                  </span>
                </div>

                {/* Details grid */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-stone-300">
                    <Phone className="h-3.5 w-3.5 text-bronze shrink-0" />
                    <a href={`tel:${booking.phone}`} className="hover:text-bronze transition-colors truncate">
                      {booking.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-stone-400">
                    <Scissors className="h-3.5 w-3.5 text-bronze shrink-0" />
                    <span className="truncate">{booking.service}</span>
                  </div>
                  {booking.barber && (
                    <div className="flex items-center gap-2 text-stone-400">
                      <User className="h-3.5 w-3.5 text-bronze shrink-0" />
                      <span className="truncate">Barber: {booking.barber}</span>
                    </div>
                  )}
                  {booking.date && (
                    <div className="flex items-center gap-2 text-stone-400">
                      <Calendar className="h-3.5 w-3.5 text-bronze shrink-0" />
                      <span>{booking.date}</span>
                    </div>
                  )}
                  {booking.time && (
                    <div className="flex items-center gap-2 text-stone-400">
                      <Clock className="h-3.5 w-3.5 text-bronze shrink-0" />
                      <span>{booking.time}</span>
                    </div>
                  )}
                </div>

                {/* Notes */}
                {booking.notes && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-white/5 p-3 text-xs text-stone-400">
                    <MessageSquare className="h-3.5 w-3.5 text-bronze shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{booking.notes}</span>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 flex-wrap">
                  {isUpdating ? (
                    <Loader2 className="h-4 w-4 text-bronze animate-spin" />
                  ) : (
                    <>
                      {booking.status !== 'confirmed' && (
                        <Button
                          onClick={() => updateStatus(booking.id, 'confirmed')}
                          size="sm"
                          className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 h-8 text-xs"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                          Confirm
                        </Button>
                      )}
                      {booking.status !== 'completed' && (
                        <Button
                          onClick={() => updateStatus(booking.id, 'completed')}
                          size="sm"
                          className="bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/30 h-8 text-xs"
                        >
                          <Check className="h-3.5 w-3.5 mr-1" />
                          Complete
                        </Button>
                      )}
                      {booking.status !== 'cancelled' && (
                        <Button
                          onClick={() => updateStatus(booking.id, 'cancelled')}
                          size="sm"
                          variant="ghost"
                          className="text-stone-400 hover:text-red-400 h-8 text-xs"
                        >
                          <XCircle className="h-3.5 w-3.5 mr-1" />
                          Cancel
                        </Button>
                      )}
                      <button
                        onClick={() => handleDelete(booking.id)}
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

function Scissors({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  )
}
