import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

export async function GET() {
  const items = await db.barber.findMany({ orderBy: { order: 'asc' } })
  return NextResponse.json({ items })
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const data = await request.json()
    const item = await db.barber.create({
      data: {
        name: String(data.name ?? ''),
        role: String(data.role ?? ''),
        bio: data.bio ? String(data.bio) : null,
        image: String(data.image ?? ''),
        specialties: data.specialties ? String(data.specialties) : null,
        experience: data.experience ? String(data.experience) : null,
        instagram: data.instagram ? String(data.instagram) : null,
        featured: Boolean(data.featured ?? false),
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
    const item = await db.barber.update({
      where: { id },
      data: {
        name: data.name !== undefined ? String(data.name) : undefined,
        role: data.role !== undefined ? String(data.role) : undefined,
        bio: data.bio !== undefined ? (data.bio ? String(data.bio) : null) : undefined,
        image: data.image !== undefined ? String(data.image) : undefined,
        specialties: data.specialties !== undefined ? (data.specialties ? String(data.specialties) : null) : undefined,
        experience: data.experience !== undefined ? (data.experience ? String(data.experience) : null) : undefined,
        instagram: data.instagram !== undefined ? (data.instagram ? String(data.instagram) : null) : undefined,
        featured: data.featured !== undefined ? Boolean(data.featured) : undefined,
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
        db.barber.update({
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
    await db.barber.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
