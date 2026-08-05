import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

export async function GET() {
  const items = await db.galleryImage.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json({ items })
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const data = await request.json()
    const item = await db.galleryImage.create({
      data: {
        url: String(data.url ?? ''),
        caption: data.caption ? String(data.caption) : null,
        order: Number(data.order ?? 0),
        featured: Boolean(data.featured ?? false),
      },
    })
    return NextResponse.json({ success: true, item })
  } catch {
    return NextResponse.json({ error: 'Create failed' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { id, ...data } = await request.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })
    const item = await db.galleryImage.update({
      where: { id },
      data: {
        url: data.url !== undefined ? String(data.url) : undefined,
        caption: data.caption !== undefined ? (data.caption ? String(data.caption) : null) : undefined,
        order: data.order !== undefined ? Number(data.order) : undefined,
        featured: data.featured !== undefined ? Boolean(data.featured) : undefined,
      },
    })
    return NextResponse.json({ success: true, item })
  } catch {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { items } = await request.json()
    if (!Array.isArray(items)) {
      return NextResponse.json({ error: 'items array required' }, { status: 400 })
    }
    // Update each item's order in parallel
    await Promise.all(
      items.map((entry: { id: string; order: number }) =>
        db.galleryImage.update({
          where: { id: entry.id },
          data: { order: Number(entry.order) },
        })
      )
    )
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Reorder failed' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { id } = await request.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })
    await db.galleryImage.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
