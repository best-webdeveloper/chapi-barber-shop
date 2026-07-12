'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Send, Loader2, CheckCircle2, MessageSquarePlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface ReviewFormProps {
  open: boolean
  onClose: () => void
}

export function ReviewForm({ open, onClose }: ReviewFormProps) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [content, setContent] = useState('')
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const reset = () => {
    setName('')
    setRole('')
    setContent('')
    setRating(5)
    setDone(false)
  }

  const handleClose = () => {
    onClose()
    setTimeout(reset, 300)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !content.trim()) {
      toast.error('Please add your name and review')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, role, content, rating }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed')
      }
      setDone(true)
      toast.success('Thank you! Your review will appear after approval.')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-charcoal-deep/80 backdrop-blur-md"
            onClick={handleClose}
          />
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl glass-dark border border-bronze/25 card-premium-dark no-scrollbar"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 glass-dark border-b border-white/10 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-bronze/15 border border-bronze/30 flex items-center justify-center">
                  <MessageSquarePlus className="h-5 w-5 text-bronze" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-stone-50">
                    {done ? 'Thank You!' : 'Share Your Experience'}
                  </h3>
                  <p className="text-xs text-stone-400 mt-0.5">
                    {done ? 'Review received' : 'We\'d love to hear about your visit'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="h-9 w-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-stone-300 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {done ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
                    className="inline-flex h-20 w-20 rounded-full bg-bronze/15 border-2 border-bronze/40 items-center justify-center mb-5"
                  >
                    <CheckCircle2 className="h-10 w-10 text-bronze" />
                  </motion.div>
                  <h4 className="font-display font-bold text-xl text-stone-50 mb-2">
                    Thanks, {name.split(' ')[0]}!
                  </h4>
                  <p className="text-sm text-stone-400 leading-relaxed max-w-sm mx-auto">
                    Your review has been received. It will appear on our site after a quick review by our team — usually within a few hours.
                  </p>
                  <Button
                    onClick={handleClose}
                    className="mt-6 w-full bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold"
                  >
                    Done
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Rating */}
                  <div className="space-y-1.5">
                    <Label className="text-xs text-stone-400 tracking-wide uppercase">
                      Your Rating
                    </Label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star
                            className={cn(
                              'h-7 w-7 transition-colors',
                              (hoverRating || rating) >= star
                                ? 'text-bronze fill-bronze'
                                : 'text-stone-700'
                            )}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-sm text-stone-400">
                        {rating} / 5
                      </span>
                    </div>
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <Label className="text-xs text-stone-400 tracking-wide uppercase">
                      Your Name *
                    </Label>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Yonas T."
                      required
                      className="bg-white/5 border-white/15 text-stone-100 placeholder:text-stone-600"
                    />
                  </div>

                  {/* Role (optional) */}
                  <div className="space-y-1.5">
                    <Label className="text-xs text-stone-400 tracking-wide uppercase">
                      How do you know us? (optional)
                    </Label>
                    <Input
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Regular Client, VIP Member..."
                      className="bg-white/5 border-white/15 text-stone-100 placeholder:text-stone-600"
                    />
                  </div>

                  {/* Review */}
                  <div className="space-y-1.5">
                    <Label className="text-xs text-stone-400 tracking-wide uppercase">
                      Your Review *
                    </Label>
                    <Textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Tell us about your experience at Chapi Barber Shop..."
                      rows={4}
                      maxLength={1000}
                      required
                      className="bg-white/5 border-white/15 text-stone-100 placeholder:text-stone-600 resize-none"
                    />
                    <p className="text-[10px] text-stone-600 text-right">
                      {content.length} / 1000
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold py-5"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Review
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-stone-600">
                    Reviews are moderated before appearing publicly
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
