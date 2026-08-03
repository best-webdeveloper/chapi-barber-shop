'use client'

import { useState, useRef, useCallback } from 'react'
import { Upload, Loader2, Link as LinkIcon, ImageIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  value: string
  onChange: (url: string) => void
  label?: string
  className?: string
}

/**
 * A combined image input: supports both URL paste and file upload.
 * Uploads go to /api/admin/upload (admin auth required).
 */
export function ImageUpload({ value, onChange, label, className }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [mode, setMode] = useState<'url' | 'upload'>(value.startsWith('/uploads/') || value.startsWith('/gallery/') || value.startsWith('/textures/') ? 'upload' : 'url')
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(async (file: File) => {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData })

      // Safely parse the JSON response. If the server returns HTML (e.g. a 404
      // page or a serverless function error), res.json() throws
      // "Unexpected token '<'". We catch that and show a helpful message.
      let data: { url?: string; error?: string }
      try {
        data = await res.json()
      } catch {
        throw new Error(
          res.ok
            ? 'Upload succeeded but the server returned an unexpected response. Check your Blob token.'
            : `Upload failed (HTTP ${res.status}). The server may be redeploying — try again in a moment.`
        )
      }

      if (!res.ok) {
        throw new Error(data.error || `Upload failed (HTTP ${res.status})`)
      }
      if (!data.url) {
        throw new Error('Upload succeeded but no URL was returned.')
      }
      onChange(data.url)
      toast.success('Image uploaded!')
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }, [onChange])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label className="text-xs text-stone-400 tracking-wide uppercase">
          {label}
        </Label>
      )}

      {/* Mode toggle */}
      <div className="flex gap-1 p-1 rounded-lg bg-white/5 border border-white/10 w-fit">
        <button
          type="button"
          onClick={() => setMode('url')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors',
            mode === 'url' ? 'bg-bronze/20 text-bronze' : 'text-stone-400 hover:text-stone-200'
          )}
        >
          <LinkIcon className="h-3 w-3" />
          URL
        </button>
        <button
          type="button"
          onClick={() => setMode('upload')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors',
            mode === 'upload' ? 'bg-bronze/20 text-bronze' : 'text-stone-400 hover:text-stone-200'
          )}
        >
          <Upload className="h-3 w-3" />
          Upload
        </button>
      </div>

      {mode === 'url' ? (
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          className="bg-white/5 border-white/15 text-stone-100 text-sm"
        />
      ) : (
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileRef.current?.click()}
          className="relative cursor-pointer rounded-lg border-2 border-dashed border-white/15 hover:border-bronze/40 bg-white/5 hover:bg-bronze/5 px-4 py-6 text-center transition-colors"
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFile(file)
              e.target.value = ''
            }}
          />
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-6 w-6 text-bronze animate-spin" />
              <span className="text-xs text-stone-400">Uploading...</span>
            </div>
          ) : value ? (
            <div className="flex flex-col items-center gap-2">
              <div className="h-20 w-20 rounded-lg overflow-hidden bg-charcoal border border-white/10">
                <img src={value} alt="preview" className="h-full w-full object-cover" />
              </div>
              <span className="text-xs text-stone-400">Click or drop to replace</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-bronze/15 flex items-center justify-center">
                <ImageIcon className="h-5 w-5 text-bronze" />
              </div>
              <span className="text-xs text-stone-400">
                <span className="text-bronze font-medium">Click to upload</span> or drag & drop
              </span>
              <span className="text-[10px] text-stone-600">JPG, PNG, WEBP · max 8MB</span>
            </div>
          )}
        </div>
      )}

      {/* Preview for URL mode */}
      {mode === 'url' && value && (
        <div className="h-16 w-16 rounded-lg overflow-hidden bg-charcoal border border-white/10">
          <img src={value} alt="preview" className="h-full w-full object-cover" />
        </div>
      )}
    </div>
  )
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={cn('block font-medium', className)}>{children}</label>
}
