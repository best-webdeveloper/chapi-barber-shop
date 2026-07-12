'use client'

import { useState, useEffect } from 'react'
import { Save, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ImageUpload } from '@/components/admin/image-upload'
import { toast } from 'sonner'
import { updateOwner } from '@/lib/admin-api'
import type { Owner } from '@/lib/types'

interface OwnerEditorProps {
  owner: Owner | null
  onChange: () => void
}

export function OwnerEditor({ owner, onChange }: OwnerEditorProps) {
  const [draft, setDraft] = useState<Partial<Owner>>(owner || {})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setDraft(owner || {})
  }, [owner])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateOwner(draft)
      toast.success('Owner info saved!')
      onChange()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-400">Edit the owner / barber profile</p>
        <Button
          onClick={handleSave}
          disabled={saving}
          size="sm"
          className="bg-bronze hover:bg-bronze-dark text-charcoal-deep"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-1" />
          )}
          Save Owner
        </Button>
      </div>

      {/* Image preview */}
      {draft.image && (
        <div className="flex items-center gap-4 rounded-2xl bg-white/5 border border-white/10 p-4">
          <div className="h-20 w-20 rounded-xl overflow-hidden bg-charcoal shrink-0">
            <img
              src={draft.image}
              alt="Owner preview"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-stone-100 truncate">
              {draft.name || 'Owner name'}
            </p>
            <p className="text-xs text-stone-500 truncate">{draft.title}</p>
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-4">
        {/* Name + Title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-stone-400 tracking-wide uppercase">Name</Label>
            <Input
              value={String(draft.name ?? '')}
              onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              className="bg-white/5 border-white/15 text-stone-100 text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-stone-400 tracking-wide uppercase">Title / Role</Label>
            <Input
              value={String(draft.title ?? '')}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              className="bg-white/5 border-white/15 text-stone-100 text-sm"
            />
          </div>
        </div>

        {/* Image upload */}
        <div className="space-y-1.5">
          <Label className="text-xs text-stone-400 tracking-wide uppercase">Image</Label>
          <ImageUpload
            value={String(draft.image ?? '')}
            onChange={(url) => setDraft((d) => ({ ...d, image: url }))}
          />
        </div>

        {/* Bio */}
        <div className="space-y-1.5">
          <Label className="text-xs text-stone-400 tracking-wide uppercase">Bio</Label>
          <Textarea
            value={String(draft.bio ?? '')}
            onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
            rows={4}
            className="bg-white/5 border-white/15 text-stone-100 text-sm resize-none"
          />
        </div>

        {/* Social + phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="text-xs text-stone-400 tracking-wide uppercase">TikTok URL</Label>
            <Input
              value={String(draft.tiktok ?? '')}
              onChange={(e) => setDraft((d) => ({ ...d, tiktok: e.target.value }))}
              className="bg-white/5 border-white/15 text-stone-100 text-sm"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="text-xs text-stone-400 tracking-wide uppercase">Instagram URL</Label>
            <Input
              value={String(draft.instagram ?? '')}
              onChange={(e) => setDraft((d) => ({ ...d, instagram: e.target.value }))}
              className="bg-white/5 border-white/15 text-stone-100 text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-stone-400 tracking-wide uppercase">Phone</Label>
            <Input
              value={String(draft.phone ?? '')}
              onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
              className="bg-white/5 border-white/15 text-stone-100 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
