'use client'

import { useState } from 'react'
import { Facebook, Twitter, Link2, Check, Share2 } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface ShareButtonsProps {
  imageUrl: string
  caption?: string
  className?: string
}

/**
 * Social sharing buttons for gallery images.
 * Shares to Facebook, Twitter, and copies the link.
 */
export function ShareButtons({ imageUrl, caption, className }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  // Build a shareable URL (absolute, so it works when shared externally)
  const absoluteUrl = imageUrl.startsWith('http')
    ? imageUrl
    : `${typeof window !== 'undefined' ? window.location.origin : ''}${imageUrl}`
  const shareText = caption
    ? `Check out this cut by Chapi Barber Shop — ${caption}!`
    : 'Check out this cut by Chapi Barber Shop!'
  const encodedUrl = encodeURIComponent(absoluteUrl)
  const encodedText = encodeURIComponent(shareText)

  const shareLinks = [
    {
      label: 'Facebook',
      icon: Facebook,
      color: 'hover:bg-blue-600 hover:border-blue-600',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: 'Twitter',
      icon: Twitter,
      color: 'hover:bg-sky-500 hover:border-sky-500',
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
  ]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(absoluteUrl)
      setCopied(true)
      toast.success('Link copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy link')
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Chapi Barber Shop',
          text: shareText,
          url: absoluteUrl,
        })
      } catch {
        // User cancelled — ignore
      }
    } else {
      handleCopy()
    }
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {/* Native share (mobile) */}
      <button
        onClick={handleNativeShare}
        className="lg:hidden h-10 w-10 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze hover:border-bronze/40 transition-all"
        aria-label="Share"
        title="Share"
      >
        <Share2 className="h-4 w-4" />
      </button>

      {/* Social platforms (desktop) */}
      <div className="hidden lg:flex items-center gap-2">
        {shareLinks.map((link) => {
          const Icon = link.icon
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'h-10 w-10 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 transition-all',
                link.color
              )}
              aria-label={`Share on ${link.label}`}
              title={`Share on ${link.label}`}
            >
              <Icon className="h-4 w-4" />
            </a>
          )
        })}
      </div>

      {/* Copy link */}
      <button
        onClick={handleCopy}
        className="h-10 w-10 rounded-full glass-dark border border-white/15 flex items-center justify-center text-stone-200 hover:text-bronze hover:border-bronze/40 transition-all"
        aria-label="Copy link"
        title="Copy link"
      >
        {copied ? (
          <Check className="h-4 w-4 text-green-400" />
        ) : (
          <Link2 className="h-4 w-4" />
        )}
      </button>
    </div>
  )
}
