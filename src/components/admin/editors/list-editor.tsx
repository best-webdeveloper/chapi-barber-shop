'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Plus, Trash2, Save, X, Pencil, GripVertical, Loader2, ImageOff, Video as VideoIcon, ArrowUp, ArrowDown } from 'lucide-react'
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

/**
 * Returns true when a string value looks like a displayable image
 * (relative path like /uploads/x.png, /gallery/y.png, or an http(s) URL
 * ending in an image extension, or a known blob URL).
 */
function looksLikeImage(value: unknown): boolean {
  if (typeof value !== 'string' || !value) return false
  if (value.startsWith('/')) return true // local served image
  if (/^https?:\/\//i.test(value)) {
    return /\.(jpe?g|png|webp|gif|avif|bmp|svg)(\?|$)/i.test(value) || value.includes('blob.vercel')
  }
  return false
}

/**
 * Find the best preview image for a list item. Checks common image-bearing
 * field names in priority order: image > thumbnail > before > after > url
 * (only when url looks like an image, e.g. gallery entries).
 */
function findPreviewImage(item: Record<string, unknown>): string | null {
  const candidates = ['image', 'thumbnail', 'before', 'after', 'url']
  for (const key of candidates) {
    if (key in item) {
      const v = item[key]
      if (looksLikeImage(v)) return v as string
    }
  }
  return null
}

/** True when the item is a video row (has a `url` + `platform` but no image). */
function isVideoItem(item: Record<string, unknown>): boolean {
  return 'platform' in item && 'url' in item && !looksLikeImage(item.url)
}

interface ListEditorProps<T extends { id: string; order: number }> {
  items: T[]
  fields: Field[]
  api: {
    create: (data: Partial<T>) => Promise<T>
    update: (id: string, data: Partial<T>) => Promise<T>
    remove: (id: string) => Promise<void>
    reorder?: (items: { id: string; order: number }[]) => Promise<void>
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
  const [reordering, setReordering] = useState(false)

  // Local copy of items so we can reorder optimistically (instant UI feedback)
  // and then persist to the backend. We sync from props whenever the set of
  // ids changes (e.g. after a CRUD operation triggers onChange → refresh).
  const [localItems, setLocalItems] = useState(items)
  const itemsKey = items.map((i) => i.id).join(',')
  const localKey = localItems.map((i) => i.id).join(',')
  if (itemsKey !== localKey) {
    setLocalItems(items)
  }

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const persistOrder = useCallback(
    async (reordered: T[]) => {
      const withNewOrders = reordered.map((item, idx) => ({ ...item, order: idx }))
      setLocalItems(withNewOrders)

      if (api.reorder) {
        setReordering(true)
        try {
          await api.reorder(
            withNewOrders.map((item) => ({ id: item.id, order: item.order }))
          )
          toast.success(`${itemName} order saved`)
          onChange()
        } catch (e) {
          toast.error(e instanceof Error ? e.message : 'Reorder failed')
          // Revert on failure
          setLocalItems(items)
        } finally {
          setReordering(false)
        }
      }
    },
    [api, itemName, onChange, items]
  )

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event
      if (!over || active.id === over.id) return

      const oldIndex = localItems.findIndex((i) => i.id === active.id)
      const newIndex = localItems.findIndex((i) => i.id === over.id)
      if (oldIndex === -1 || newIndex === -1) return

      const reordered = arrayMove(localItems, oldIndex, newIndex)
      await persistOrder(reordered)
    },
    [localItems, persistOrder]
  )

  // Manual move up/down — accessible alternative to drag-and-drop
  const moveItem = useCallback(
    async (id: string, direction: 'up' | 'down') => {
      const index = localItems.findIndex((i) => i.id === id)
      if (index === -1) return
      const targetIndex = direction === 'up' ? index - 1 : index + 1
      if (targetIndex < 0 || targetIndex >= localItems.length) return

      const reordered = arrayMove(localItems, index, targetIndex)
      await persistOrder(reordered)
    },
    [localItems, persistOrder]
  )

  const startEdit = (item: T) => {
    setEditingId(item.id)
    setDraft(item as unknown as Record<string, unknown>)
    setAdding(false)
  }

  const startAdd = () => {
    setAdding(true)
    setEditingId(null)
    setDraft({ ...newItemDefaults, order: localItems.length } as Record<string, unknown>)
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

  const canReorder = !!api.reorder && localItems.length > 1

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <p className="text-sm text-stone-400">
            {localItems.length} {itemName.toLowerCase()}
            {localItems.length !== 1 ? 's' : ''}
          </p>
          {canReorder && (
            <span className="text-[10px] uppercase tracking-wider text-bronze/70 bg-bronze/10 px-2 py-0.5 rounded-full border border-bronze/20">
              Drag to reorder
            </span>
          )}
          {reordering && <Loader2 className="h-3.5 w-3.5 text-bronze animate-spin" />}
        </div>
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

      {/* Items list — wrapped in DndContext + SortableContext for drag reorder.
          Only enabled when the API supports reorder AND there's more than 1 item. */}
      {canReorder ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={localItems.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {localItems.map((item, idx) => (
                <SortableRow
                  key={item.id}
                  item={item}
                  isEditing={editingId === item.id}
                  canMoveUp={idx > 0}
                  canMoveDown={idx < localItems.length - 1}
                  onMoveUp={() => moveItem(item.id, 'up')}
                  onMoveDown={() => moveItem(item.id, 'down')}
                  fields={fields}
                  draft={draft}
                  updateField={updateField}
                  onSave={handleSave}
                  onCancel={cancel}
                  saving={saving}
                  itemName={itemName}
                  renderPreview={renderPreview}
                  onEdit={() => startEdit(item)}
                  onDelete={() => handleDelete(item.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      ) : (
        /* Non-sortable fallback (1 item or reorder not supported) */
        <div className="space-y-3">
          {localItems.map((item) => (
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
                <ItemRow
                  item={item}
                  itemName={itemName}
                  renderPreview={renderPreview}
                  onEdit={() => startEdit(item)}
                  onDelete={() => handleDelete(item.id)}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ---- SortableRow: a single sortable item (drag handle + row + move buttons)

function SortableRow<T extends { id: string; order: number }>({
  item,
  isEditing,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  fields,
  draft,
  updateField,
  onSave,
  onCancel,
  saving,
  itemName,
  renderPreview,
  onEdit,
  onDelete,
}: {
  item: T
  isEditing: boolean
  canMoveUp: boolean
  canMoveDown: boolean
  onMoveUp: () => void
  onMoveDown: () => void
  fields: Field[]
  draft: Record<string, unknown>
  updateField: (key: string, value: unknown) => void
  onSave: () => void
  onCancel: () => void
  saving: boolean
  itemName: string
  renderPreview?: (item: T) => string
  onEdit: () => void
  onDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
    disabled: isEditing,
  })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
    opacity: isDragging ? 0.7 : 1,
  }

  if (isEditing) {
    // When editing, render the form without drag capability
    return (
      <div ref={setNodeRef} style={style}>
        <EditorForm
          fields={fields}
          draft={draft}
          updateField={updateField}
          onSave={onSave}
          onCancel={onCancel}
          saving={saving}
        />
      </div>
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-4 hover:border-bronze/30 transition-colors"
      {...attributes}
    >
      {/* Drag handle — only this element triggers the drag, so the edit/delete
          buttons and the image don't start a drag. */}
      <button
        type="button"
        className="shrink-0 cursor-grab active:cursor-grabbing text-stone-500 hover:text-bronze transition-colors touch-none"
        aria-label="Drag to reorder"
        title="Drag to reorder"
        {...listeners}
      >
        <GripVertical className="h-5 w-5" />
      </button>

      {/* Move up/down buttons — accessible alternative to drag */}
      <div className="flex flex-col gap-0.5 shrink-0">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={!canMoveUp}
          aria-label="Move up"
          title="Move up"
          className="h-5 w-5 rounded flex items-center justify-center text-stone-500 hover:text-bronze disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={!canMoveDown}
          aria-label="Move down"
          title="Move down"
          className="h-5 w-5 rounded flex items-center justify-center text-stone-500 hover:text-bronze disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Smart preview thumbnail */}
      {(() => {
        const record = item as unknown as Record<string, unknown>
        const preview = findPreviewImage(record)
        if (preview) {
          return (
            <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0 border border-white/10">
              <img
                src={preview}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => {
                  ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
          )
        }
        if (isVideoItem(record)) {
          return (
            <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0 border border-white/10 flex items-center justify-center">
              <VideoIcon className="h-5 w-5 text-bronze/70" />
            </div>
          )
        }
        return (
          <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0 border border-white/10 flex items-center justify-center">
            <ImageOff className="h-5 w-5 text-stone-600" />
          </div>
        )
      })()}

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

      {/* Action buttons */}
      <div className="flex gap-1 shrink-0">
        <button
          onClick={onEdit}
          title="Edit details"
          aria-label={`Edit ${itemName.toLowerCase()}`}
          className="h-9 w-9 rounded-lg bg-bronze/15 border border-bronze/25 hover:bg-bronze/25 flex items-center justify-center text-bronze transition-colors"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={onDelete}
          title="Delete"
          aria-label={`Delete ${itemName.toLowerCase()}`}
          className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/20 hover:border-red-500/30 flex items-center justify-center text-stone-400 hover:text-red-400 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

// ---- ItemRow: non-sortable row (used when reorder is not available) ------

function ItemRow<T extends { id: string; order: number }>({
  item,
  itemName,
  renderPreview,
  onEdit,
  onDelete,
}: {
  item: T
  itemName: string
  renderPreview?: (item: T) => string
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="group flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-4 hover:border-bronze/30 transition-colors">
      <GripVertical className="h-4 w-4 text-stone-600 shrink-0" />

      {/* Smart preview thumbnail */}
      {(() => {
        const record = item as unknown as Record<string, unknown>
        const preview = findPreviewImage(record)
        if (preview) {
          return (
            <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0 border border-white/10">
              <img
                src={preview}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => {
                  ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
          )
        }
        if (isVideoItem(record)) {
          return (
            <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0 border border-white/10 flex items-center justify-center">
              <VideoIcon className="h-5 w-5 text-bronze/70" />
            </div>
          )
        }
        return (
          <div className="h-12 w-12 rounded-lg overflow-hidden bg-charcoal shrink-0 border border-white/10 flex items-center justify-center">
            <ImageOff className="h-5 w-5 text-stone-600" />
          </div>
        )
      })()}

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

      {/* Action buttons */}
      <div className="flex gap-1">
        <button
          onClick={onEdit}
          title="Edit details"
          aria-label={`Edit ${itemName.toLowerCase()}`}
          className="h-9 w-9 rounded-lg bg-bronze/15 border border-bronze/25 hover:bg-bronze/25 flex items-center justify-center text-bronze transition-colors"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={onDelete}
          title="Delete"
          aria-label={`Delete ${itemName.toLowerCase()}`}
          className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/20 hover:border-red-500/30 flex items-center justify-center text-stone-400 hover:text-red-400 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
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
      className="rounded-xl bg-bronze/5 border border-bronze/25 p-4 space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {fields.map((field) => {
          const isFull = field.full
          const value = draft[field.key] ?? ''
          return (
            <div
              key={field.key}
              className={cn('space-y-1.5', isFull && 'sm:col-span-2')}
            >
              <Label className="text-xs text-stone-400">
                {field.label}
              </Label>
              {field.type === 'textarea' ? (
                <Textarea
                  value={String(value ?? '')}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  rows={3}
                  className="bg-white/5 border-white/10 text-stone-100"
                />
              ) : field.type === 'checkbox' ? (
                <button
                  type="button"
                  onClick={() => updateField(field.key, !value)}
                  className={cn(
                    'relative h-6 w-11 rounded-full transition-colors',
                    value ? 'bg-bronze' : 'bg-white/10'
                  )}
                >
                  <span
                    className={cn(
                      'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform',
                      value ? 'translate-x-5' : 'translate-x-0.5'
                    )}
                  />
                </button>
              ) : field.type === 'image' ? (
                <ImageUpload
                  value={String(value ?? '')}
                  onChange={(url) => updateField(field.key, url)}
                />
              ) : (
                <Input
                  type={field.type === 'number' ? 'number' : field.type === 'url' ? 'url' : 'text'}
                  value={String(value ?? '')}
                  onChange={(e) =>
                    updateField(
                      field.key,
                      field.type === 'number' ? Number(e.target.value) : e.target.value
                    )
                  }
                  placeholder={field.placeholder}
                  className="bg-white/5 border-white/10 text-stone-100"
                />
              )}
            </div>
          )
        })}
      </div>

      <div className="flex gap-2 pt-2">
        <Button
          onClick={onSave}
          disabled={saving}
          className="bg-bronze hover:bg-bronze-dark text-charcoal-deep"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 mr-1 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-1" />
              {isNew ? 'Add' : 'Save'}
            </>
          )}
        </Button>
        <Button
          onClick={onCancel}
          variant="outline"
          className="border-white/20 text-stone-300"
        >
          <X className="h-4 w-4 mr-1" />
          Cancel
        </Button>
      </div>
    </motion.div>
  )
}
