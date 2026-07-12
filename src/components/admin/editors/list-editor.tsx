'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Save, X, Pencil, GripVertical, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ImageUpload } from '@/components/admin/image-upload'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export interface Field {
  key: string
  label: string
  type: 'text' | 'textarea' | 'number' | 'checkbox' | 'url' | 'image'
  placeholder?: string
  full?: boolean
}

interface ListEditorProps<T extends { id: string; order: number }> {
  items: T[]
  fields: Field[]
  api: {
    create: (data: Partial<T>) => Promise<T>
    update: (id: string, data: Partial<T>) => Promise<T>
    remove: (id: string) => Promise<void>
  }
  itemName: string
  newItemDefaults: Partial<T>
  renderPreview?: (item: T) => string
  onChange: () => void
}

export function ListEditor<T extends { id: string; order: number }>({
  items,
  fields,
  api,
  itemName,
  newItemDefaults,
  renderPreview,
  onChange,
}: ListEditorProps<T>) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Record<string, unknown>>({})
  const [saving, setSaving] = useState(false)
  const [adding, setAdding] = useState(false)

  const startEdit = (item: T) => {
    setEditingId(item.id)
    setDraft(item as unknown as Record<string, unknown>)
    setAdding(false)
  }

  const startAdd = () => {
    setAdding(true)
    setEditingId(null)
    setDraft({ ...newItemDefaults, order: items.length } as Record<string, unknown>)
  }

  const cancel = () => {
    setEditingId(null)
    setAdding(false)
    setDraft({})
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      if (adding) {
        await api.create(draft as Partial<T>)
        toast.success(`${itemName} added`)
      } else if (editingId) {
        await api.update(editingId, draft as Partial<T>)
        toast.success(`${itemName} updated`)
      }
      cancel()
      onChange()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm(`Delete this ${itemName.toLowerCase()}?`)) return
    try {
      await api.remove(id)
      toast.success(`${itemName} deleted`)
      onChange()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Delete failed')
    }
  }

  const updateField = (key: string, value: unknown) => {
    setDraft((d) => ({ ...d, [key]: value }))
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-400">
          {items.length} {itemName.toLowerCase()}
          {items.length !== 1 ? 's' : ''}
        </p>
        <Button
          onClick={startAdd}
          size="sm"
          className="bg-bronze hover:bg-bronze-dark text-charcoal-deep"
        >
          <Plus className="h-4 w-4 mr-1" />
          Add {itemName}
        </Button>
      </div>

      {/* Add form */}
      <AnimatePresence>
        {adding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <EditorForm
              fields={fields}
              draft={draft}
              updateField={updateField}
              onSave={handleSave}
              onCancel={cancel}
              saving={saving}
              isNew
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Items list */}
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id}>
            {editingId === item.id ? (
              <EditorForm
                fields={fields}
                draft={draft}
                updateField={updateField}
                onSave={handleSave}
                onCancel={cancel}
                saving={saving}
              />
            ) : (
              <div className="group flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-4 hover:border-bronze/30 transition-colors">
                <GripVertical className="h-4 w-4 text-stone-600 shrink-0" />

                {/* Preview image if available */}
                {'image' in item && typeof item.image === 'string' && (
                  <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0">
                    <img
                      src={item.image as string}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                {'url' in item && typeof item.url === 'string' && !('image' in item) && (
                  <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0 flex items-center justify-center">
                    <span className="text-[8px] text-stone-500">URL</span>
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-stone-100 truncate">
                    {renderPreview
                      ? renderPreview(item)
                      : String(
                          (item as Record<string, unknown>).name ||
                            (item as Record<string, unknown>).title ||
                            (item as Record<string, unknown>).day ||
                            'Item'
                        )}
                  </p>
                  <p className="text-xs text-stone-500 truncate">
                    Order: {item.order}
                    {'priceFrom' in item && ` · ${item.priceFrom}–${item.priceTo} birr`}
                  </p>
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() => startEdit(item)}
                    className="h-8 w-8 rounded-lg bg-white/5 hover:bg-bronze/20 flex items-center justify-center text-stone-400 hover:text-bronze transition-colors"
                    aria-label={`Edit ${itemName}`}
                    title="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="h-8 w-8 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center text-stone-400 hover:text-red-400 transition-colors"
                    aria-label={`Delete ${itemName}`}
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

interface EditorFormProps {
  fields: Field[]
  draft: Record<string, unknown>
  updateField: (key: string, value: unknown) => void
  onSave: () => void
  onCancel: () => void
  saving: boolean
  isNew?: boolean
}

function EditorForm({
  fields,
  draft,
  updateField,
  onSave,
  onCancel,
  saving,
  isNew,
}: EditorFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl bg-bronze/5 border border-bronze/25 p-5 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div
            key={field.key}
            className={cn('space-y-1.5', field.full && 'sm:col-span-2')}
          >
            <Label className="text-xs text-stone-400 tracking-wide uppercase">
              {field.label}
            </Label>
            {field.type === 'textarea' ? (
              <Textarea
                value={String(draft[field.key] ?? '')}
                onChange={(e) => updateField(field.key, e.target.value)}
                placeholder={field.placeholder}
                rows={3}
                className="bg-white/5 border-white/15 text-stone-100 text-sm resize-none"
              />
            ) : field.type === 'checkbox' ? (
              <button
                type="button"
                onClick={() => updateField(field.key, !draft[field.key])}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors',
                  draft[field.key]
                    ? 'bg-bronze/20 border-bronze/40 text-bronze'
                    : 'bg-white/5 border-white/15 text-stone-400'
                )}
              >
                <div
                  className={cn(
                    'h-4 w-4 rounded border flex items-center justify-center',
                    draft[field.key]
                      ? 'bg-bronze border-bronze'
                      : 'border-stone-500'
                  )}
                >
                  {draft[field.key] && <span className="text-[10px] text-charcoal-deep">✓</span>}
                </div>
                {draft[field.key] ? 'Enabled' : 'Disabled'}
              </button>
            ) : field.type === 'image' ? (
              <ImageUpload
                value={String(draft[field.key] ?? '')}
                onChange={(url) => updateField(field.key, url)}
                className="bg-white/5 border border-white/15 rounded-lg p-3"
              />
            ) : (
              <Input
                type={field.type === 'number' ? 'number' : 'text'}
                value={String(draft[field.key] ?? '')}
                onChange={(e) =>
                  updateField(
                    field.key,
                    field.type === 'number' ? Number(e.target.value) : e.target.value
                  )
                }
                placeholder={field.placeholder}
                className="bg-white/5 border-white/15 text-stone-100 text-sm"
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-2">
        <Button
          onClick={onSave}
          disabled={saving}
          size="sm"
          className="bg-bronze hover:bg-bronze-dark text-charcoal-deep"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-1" />
          )}
          {isNew ? 'Add' : 'Save'}
        </Button>
        <Button
          onClick={onCancel}
          size="sm"
          variant="ghost"
          className="text-stone-400 hover:text-stone-200"
        >
          <X className="h-4 w-4 mr-1" />
          Cancel
        </Button>
      </div>
    </motion.div>
  )
}
