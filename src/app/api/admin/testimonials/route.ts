import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

export async function GET() {
  const items = await db.testimonial.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json({ items })
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const data = await request.json()
    const item = await db.testimonial.create({
      data: {
        name: String(data.name ?? ''),
        role: data.role ? String(data.role) : null,
        content: String(data.content ?? ''),
        rating: Number(data.rating ?? 5),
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
    const item = await db.testimonial.update({
      where: { id },
      data: {
        name: data.name !== undefined ? String(data.name) : undefined,
        role: data.role !== undefined ? (data.role ? String(data.role) : null) : undefined,
        content: data.content !== undefined ? String(data.content) : undefined,
        rating: data.rating !== undefined ? Number(data.rating) : undefined,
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
        db.testimonial.update({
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
    await db.testimonial.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
