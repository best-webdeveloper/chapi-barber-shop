'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Lock, Shield, Loader2, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

interface AdminLoginProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AdminLogin({ open, onClose, onSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password) return

    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Login failed')
      }

      toast.success('Welcome back, Chapi!')
      setPassword('')
      onSuccess()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Invalid password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-charcoal-deep/90 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className="relative w-full max-w-md rounded-3xl glass-dark border border-bronze/25 card-premium-dark overflow-hidden"
          >
            {/* Decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-40 w-64 rounded-full bg-bronze/15 blur-3xl pointer-events-none" />

            <div className="relative p-8">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 h-9 w-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-stone-400 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-6">
                <motion.div
                  animate={{ boxShadow: ['0 0 0 0 oklch(0.72 0.09 75 / 0.4)', '0 0 0 16px oklch(0.72 0.09 75 / 0)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-16 w-16 rounded-2xl bg-bronze/15 border border-bronze/30 flex items-center justify-center"
                >
                  <Shield className="h-8 w-8 text-bronze" />
                </motion.div>
              </div>

              <h2 className="font-display font-bold text-2xl text-stone-50 text-center">
                Admin Access
              </h2>
              <p className="text-sm text-stone-400 text-center mt-2">
                Enter your password to manage your website content
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-password" className="text-stone-300 text-xs tracking-wider uppercase">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
                    <Input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="bg-white/5 border-white/15 text-stone-100 placeholder:text-stone-600 pl-10 pr-10 py-3"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading || !password}
                  className="w-full bg-bronze hover:bg-bronze-dark text-charcoal-deep font-bold py-3"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      Unlock Dashboard
                    </>
                  )}
                </Button>
              </form>

              <p className="text-center text-xs text-stone-600 mt-6">
                Default password: <span className="text-bronze/70 font-mono">chapi2024</span>
                <br />
                <span className="text-stone-700">Change it in Settings after login</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
