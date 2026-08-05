'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Phone,
  Scissors,
  MapPin,
  Clock,
  Crown,
  Baby,
  Loader2,
  CheckCircle2,
  Calendar,
  User,
  MessageSquare,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import type { Service, Barber } from '@/lib/types'

interface BookingDialogProps {
  open: boolean
  onClose: () => void
  phone: string
  address: string
  services: Service[]
  barbers?: Barber[]
}

const sectionIcons: Record<string, typeof Crown> = {
  VIP: Crown,
  Normal: Scissors,
  'Baby & Child': Baby,
}

type Step = 'select' | 'details' | 'success'

export function BookingDialog({
  open,
  onClose,
  phone,
  address,
  services,
  barbers = [],
}: BookingDialogProps) {
  const [step, setStep] = useState<Step>('select')
  const [selectedService, setSelectedService] = useState<string>('')
  const [selectedBarber, setSelectedBarber] = useState<string>('')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)

  const reset = () => {
    setStep('select')
    setSelectedService('')
    setSelectedBarber('')
    setForm({ name: '', phone: '', date: '', time: '', notes: '' })
  }

  const handleClose = () => {
    onClose()
    // Delay reset so the close animation isn't janky
    setTimeout(reset, 300)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedService || !form.name.trim() || !form.phone.trim()) {
      toast.error('Please fill in your name, phone, and select a service')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          service: selectedService,
          barber: selectedBarber || null,
          date: form.date || null,
          time: form.time || null,
          notes: form.notes || null,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Submission failed')
      }

      setStep('success')
      toast.success('Booking request sent! We\'ll call you to confirm.')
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
              <div>
                <h3 className="font-display font-bold text-2xl text-stone-50">
                  {step === 'select' && 'Book Your Cut'}
                  {step === 'details' && 'Your Details'}
                  {step === 'success' && 'Request Sent!'}
                </h3>
                <p className="text-sm text-stone-400 mt-0.5">
                  {step === 'select' && 'Choose your section to begin'}
                  {step === 'details' && `Service: ${selectedService}`}
                  {step === 'success' && 'We\'ll be in touch shortly'}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="h-10 w-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-stone-300 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Progress indicator */}
            {step !== 'success' && (
              <div className="px-6 pt-4 flex items-center gap-2">
                <div className={cn('flex-1 h-1 rounded-full transition-colors', step === 'select' ? 'bg-bronze' : 'bg-bronze/40')} />
                <div className={cn('flex-1 h-1 rounded-full transition-colors', step === 'details' ? 'bg-bronze' : 'bg-white/10')} />
              </div>
            )}

            <div className="p-6">
              {/* STEP 1: Service selection */}
              {step === 'select' && (
                <div className="space-y-3">
                  {services.map((service) => {
                    const Icon = sectionIcons[service.name] || Scissors
                    const isSelected = selectedService === service.name
                    return (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service.name)}
                        className={cn(
                          'w-full text-left rounded-2xl border p-5 transition-all',
                          isSelected
                            ? 'bg-bronze/15 border-bronze/50 ring-1 ring-bronze/30'
                            : 'bg-white/5 border-white/10 hover:border-bronze/30'
                        )}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className={cn(
                            'h-10 w-10 rounded-xl flex items-center justify-center transition-colors',
                            isSelected ? 'bg-bronze text-charcoal-deep' : 'bg-bronze/15 border border-bronze/25'
                          )}>
                            <Icon className="h-5 w-5 text-bronze [&_*]:fill-charcoal-deep" style={isSelected ? { color: 'var(--charcoal-deep)' } : {}} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-display font-bold text-stone-50">
                              {service.name}
                            </h4>
                            <p className="text-xs text-bronze">
                              {service.priceFrom} – {service.priceTo} birr
                            </p>
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="h-5 w-5 text-bronze" />
                          )}
                        </div>
                        <p className="text-sm text-stone-400 leading-relaxed">
                          {service.description}
                        </p>
                      </button>
                    )
                  })}

                  <Button
                    onClick={() => setStep('details')}
                    disabled={!selectedService}
                    className="w-full bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold py-5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue
                  </Button>

                  <div className="pt-3 border-t border-white/10">
                    <p className="text-center text-xs text-stone-500 mb-2">
                      Prefer to call? We&apos;re here 7 days a week
                    </p>
                    <a href={`tel:${phone}`}>
                      <Button variant="outline" className="w-full border-white/20 text-stone-200 hover:bg-white/5">
                        <Phone className="h-4 w-4 mr-2" />
                        {phone}
                      </Button>
                    </a>
                  </div>
                </div>
              )}

              {/* STEP 2: Details form */}
              {step === 'details' && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Barber selection */}
                  {barbers.length > 0 && (
                    <div className="space-y-1.5">
                      <Label className="text-xs text-stone-400 tracking-wide uppercase flex items-center gap-1.5">
                        <Scissors className="h-3 w-3" /> Choose Your Barber (optional)
                      </Label>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        <button
                          type="button"
                          onClick={() => setSelectedBarber('')}
                          className={cn(
                            'shrink-0 px-3 py-2 rounded-xl border text-xs font-medium transition-all',
                            !selectedBarber
                              ? 'bg-bronze/15 border-bronze/40 text-bronze'
                              : 'bg-white/5 border-white/10 text-stone-400 hover:text-stone-200'
                          )}
                        >
                          Any barber
                        </button>
                        {barbers.map((barber) => (
                          <button
                            key={barber.id}
                            type="button"
                            onClick={() => setSelectedBarber(barber.name)}
                            className={cn(
                              'shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-all',
                              selectedBarber === barber.name
                                ? 'bg-bronze/15 border-bronze/40 ring-1 ring-bronze/30'
                                : 'bg-white/5 border-white/10 hover:border-bronze/20'
                            )}
                          >
                            <div className="h-7 w-7 rounded-full overflow-hidden bg-charcoal shrink-0">
                              <img src={barber.image} alt={barber.name} className="h-full w-full object-cover" />
                            </div>
                            <span className={cn(
                              'text-xs font-medium whitespace-nowrap',
                              selectedBarber === barber.name ? 'text-bronze' : 'text-stone-300'
                            )}>
                              {barber.name}
                            </span>
                            {barber.featured && (
                              <Crown className="h-3 w-3 text-bronze shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <Label className="text-xs text-stone-400 tracking-wide uppercase flex items-center gap-1.5">
                      <User className="h-3 w-3" /> Your Name *
                    </Label>
                    <Input
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="e.g. Yonas T."
                      required
                      className="bg-white/5 border-white/15 text-stone-100 placeholder:text-stone-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-stone-400 tracking-wide uppercase flex items-center gap-1.5">
                      <Phone className="h-3 w-3" /> Phone Number *
                    </Label>
                    <Input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="e.g. 0912345678"
                      required
                      className="bg-white/5 border-white/15 text-stone-100 placeholder:text-stone-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs text-stone-400 tracking-wide uppercase flex items-center gap-1.5">
                        <Calendar className="h-3 w-3" /> Preferred Date
                      </Label>
                      <Input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                        className="bg-white/5 border-white/15 text-stone-100"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs text-stone-400 tracking-wide uppercase flex items-center gap-1.5">
                        <Clock className="h-3 w-3" /> Preferred Time
                      </Label>
                      <Input
                        type="time"
                        value={form.time}
                        onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                        className="bg-white/5 border-white/15 text-stone-100"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-stone-400 tracking-wide uppercase flex items-center gap-1.5">
                      <MessageSquare className="h-3 w-3" /> Notes (optional)
                    </Label>
                    <Textarea
                      value={form.notes}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                      placeholder="Anything specific? Style, barber preference, etc."
                      rows={3}
                      className="bg-white/5 border-white/15 text-stone-100 placeholder:text-stone-600 resize-none"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      onClick={() => setStep('select')}
                      variant="outline"
                      className="border-white/20 text-stone-300 hover:bg-white/5"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send Booking Request'
                      )}
                    </Button>
                  </div>
                </form>
              )}

              {/* STEP 3: Success — with celebratory confetti burst */}
              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative text-center py-6 overflow-hidden"
                >
                  {/* Confetti burst — pure decorative particles that fly out
                      from the checkmark. Uses Framer Motion for the physics. */}
                  <div className="absolute inset-0 pointer-events-none" aria-hidden>
                    {Array.from({ length: 18 }).map((_, i) => {
                      // Pre-compute random-ish but stable trajectory per particle
                      const angle = (i / 18) * Math.PI * 2 + (i % 3) * 0.3
                      const distance = 80 + (i % 4) * 35
                      const x = Math.cos(angle) * distance
                      const y = Math.sin(angle) * distance
                      const colors = ['#f0c878', '#d4a056', '#b8843a', '#fde8b8', '#e8c878']
                      const color = colors[i % colors.length]
                      const size = 6 + (i % 3) * 3
                      return (
                        <motion.span
                          key={i}
                          className="absolute left-1/2 top-12 rounded-sm"
                          style={{
                            width: size,
                            height: size,
                            backgroundColor: color,
                            marginLeft: -size / 2,
                          }}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
                          animate={{
                            x,
                            y: y + 60, // gravity pull
                            opacity: [1, 1, 0],
                            scale: [1, 0.8, 0.4],
                            rotate: (i % 2 === 0 ? 360 : -360) * (1 + (i % 3) * 0.2),
                          }}
                          transition={{
                            duration: 1.4 + (i % 4) * 0.15,
                            delay: 0.15 + (i % 5) * 0.02,
                            ease: 'easeOut',
                          }}
                        />
                      )
                    })}
                  </div>

                  {/* Pulsing rings behind the checkmark */}
                  <motion.div
                    aria-hidden
                    className="absolute left-1/2 top-6 -translate-x-1/2 pointer-events-none"
                  >
                    {[0, 1, 2].map((ring) => (
                      <motion.div
                        key={ring}
                        className="absolute rounded-full border border-bronze/40"
                        style={{ width: 80, height: 80, left: -40, top: 0 }}
                        initial={{ scale: 0.5, opacity: 0.6 }}
                        animate={{ scale: [0.5, 2.2], opacity: [0.6, 0] }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: ring * 0.4,
                          ease: 'easeOut',
                        }}
                      />
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
                    className="relative inline-flex h-20 w-20 rounded-full bg-bronze/15 border-2 border-bronze/40 items-center justify-center mb-5"
                  >
                    {/* Inner glow */}
                    <motion.div
                      aria-hidden
                      className="absolute inset-0 rounded-full"
                      style={{
                        boxShadow: '0 0 30px rgba(212,160,86,0.5)',
                      }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <CheckCircle2 className="relative h-10 w-10 text-bronze" />
                  </motion.div>
                  <h4 className="font-display font-bold text-xl text-stone-50 mb-2">
                    Thank you, {form.name.split(' ')[0]}!
                  </h4>
                  <p className="text-sm text-stone-400 leading-relaxed max-w-sm mx-auto">
                    Your booking request for <span className="text-bronze font-medium">{selectedService}</span>{selectedBarber && <> with <span className="text-bronze font-medium">{selectedBarber}</span></>} has been received.
                    We&apos;ll call you at <span className="text-bronze font-medium">{form.phone}</span> to confirm your appointment.
                  </p>

                  <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-4 text-left space-y-2">
                    <div className="flex items-center gap-2 text-xs text-stone-400">
                      <Phone className="h-3.5 w-3.5 text-bronze" />
                      Need to reach us? Call {phone}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-stone-400">
                      <MapPin className="h-3.5 w-3.5 text-bronze shrink-0 mt-0.5" />
                      <span>{address}</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleClose}
                    className="mt-6 w-full bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold"
                  >
                    Done
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
