import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

export async function GET() {
  const items = await db.offer.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json({ items })
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const data = await request.json()
    const item = await db.offer.create({
      data: {
        title: String(data.title ?? ''),
        description: String(data.description ?? ''),
        badge: data.badge ? String(data.badge) : null,
        icon: data.icon ? String(data.icon) : null,
        active: Boolean(data.active ?? true),
        order: Number(data.order ?? 0),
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
    const item = await db.offer.update({
      where: { id },
      data: {
        title: data.title !== undefined ? String(data.title) : undefined,
        description: data.description !== undefined ? String(data.description) : undefined,
        badge: data.badge !== undefined ? (data.badge ? String(data.badge) : null) : undefined,
        icon: data.icon !== undefined ? (data.icon ? String(data.icon) : null) : undefined,
        active: data.active !== undefined ? Boolean(data.active) : undefined,
        order: data.order !== undefined ? Number(data.order) : undefined,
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
    await Promise.all(
      items.map((entry: { id: string; order: number }) =>
        db.offer.update({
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
    await db.offer.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
