import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

export async function GET() {
  const items = await db.achievement.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json({ items })
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const data = await request.json()
    const item = await db.achievement.create({
      data: {
        title: String(data.title ?? ''),
        value: String(data.value ?? ''),
        description: String(data.description ?? ''),
        icon: String(data.icon ?? 'award'),
        color: String(data.color ?? 'bronze'),
        order: Number(data.order ?? 0),
      },
    })
    return NextResponse.json({ success: true, item })
  } catch { return NextResponse.json({ error: 'Create failed' }, { status: 500 }) }
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id, ...data } = await request.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })
    const item = await db.achievement.update({
      where: { id },
      data: {
        title: data.title !== undefined ? String(data.title) : undefined,
        value: data.value !== undefined ? String(data.value) : undefined,
        description: data.description !== undefined ? String(data.description) : undefined,
        icon: data.icon !== undefined ? String(data.icon) : undefined,
        color: data.color !== undefined ? String(data.color) : undefined,
        order: data.order !== undefined ? Number(data.order) : undefined,
      },
    })
    return NextResponse.json({ success: true, item })
  } catch { return NextResponse.json({ error: 'Update failed' }, { status: 500 }) }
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
        db.achievement.update({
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
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id } = await request.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })
    await db.achievement.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch { return NextResponse.json({ error: 'Delete failed' }, { status: 500 }) }
}
