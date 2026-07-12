import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

/**
 * GET /api/admin/bookings — list all bookings (admin only).
 * Optional `status` query param to filter.
 */
export async function GET(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  const where = status && status !== 'all' ? { status } : {}
  const bookings = await db.booking.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ bookings })
}

/**
 * PUT /api/admin/bookings — update a booking's status.
 * Body: { id, status }
 */
export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id, status } = await request.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })

    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled']
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    const booking = await db.booking.update({
      where: { id },
      data: { status },
    })

    return NextResponse.json({ success: true, booking })
  } catch {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/bookings — delete a booking.
 * Body: { id }
 */
export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await request.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })

    await db.booking.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
