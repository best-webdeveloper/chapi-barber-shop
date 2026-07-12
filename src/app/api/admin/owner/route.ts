import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

/**
 * GET owner info (admin only — public uses /api/content)
 */
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const owner = await db.owner.findFirst()
  return NextResponse.json({ owner })
}

/**
 * PUT owner info. Body: owner fields (name, title, bio, image, tiktok, instagram, phone)
 * Creates if none exists, updates the first otherwise.
 */
export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const data = await request.json()
    const existing = await db.owner.findFirst()

    const fields = {
      name: String(data.name ?? ''),
      title: String(data.title ?? ''),
      bio: String(data.bio ?? ''),
      image: String(data.image ?? ''),
      tiktok: data.tiktok ? String(data.tiktok) : null,
      instagram: data.instagram ? String(data.instagram) : null,
      phone: data.phone ? String(data.phone) : null,
    }

    let owner
    if (existing) {
      owner = await db.owner.update({ where: { id: existing.id }, data: fields })
    } else {
      owner = await db.owner.create({ data: fields })
    }

    return NextResponse.json({ success: true, owner })
  } catch {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}
