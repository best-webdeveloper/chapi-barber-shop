import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

export async function GET() {
  const items = await db.transformation.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json({ items })
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const data = await request.json()
    const item = await db.transformation.create({
      data: {
        before: String(data.before ?? ''),
        after: String(data.after ?? ''),
        label: String(data.label ?? ''),
        order: Number(data.order ?? 0),
        active: data.active !== undefined ? Boolean(data.active) : true,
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
    const item = await db.transformation.update({
      where: { id },
      data: {
        before: data.before !== undefined ? String(data.before) : undefined,
        after: data.after !== undefined ? String(data.after) : undefined,
        label: data.label !== undefined ? String(data.label) : undefined,
        order: data.order !== undefined ? Number(data.order) : undefined,
        active: data.active !== undefined ? Boolean(data.active) : undefined,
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
        db.transformation.update({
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
    await db.transformation.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
