import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/auth'

/**
 * GET /api/admin/reviews — list all review submissions (admin only).
 * Optional `status` query param to filter.
 */
export async function GET(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  const where = status && status !== 'all' ? { status } : {}
  const reviews = await db.reviewSubmission.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ reviews })
}

/**
 * PUT /api/admin/reviews — update a review's status, or approve (promote to Testimonial).
 * Body: { id, action } where action is 'approve' | 'reject' | 'pending'
 */
export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id, action } = await request.json()
    if (!id || !action) {
      return NextResponse.json({ error: 'id and action required' }, { status: 400 })
    }

    const submission = await db.reviewSubmission.findUnique({ where: { id } })
    if (!submission) {
      return NextResponse.json({ error: 'Review not found' }, { status: 404 })
    }

    if (action === 'approve') {
      // Promote to a published Testimonial
      const existing = await db.testimonial.findFirst({
        where: { name: submission.name, content: submission.content },
      })
      if (!existing) {
        const count = await db.testimonial.count()
        await db.testimonial.create({
          data: {
            name: submission.name,
            role: submission.role,
            content: submission.content,
            rating: submission.rating,
            order: count + 1,
          },
        })
      }
      await db.reviewSubmission.update({
        where: { id },
        data: { status: 'approved' },
      })
      return NextResponse.json({ success: true, promoted: true })
    }

    if (action === 'reject') {
      await db.reviewSubmission.update({
        where: { id },
        data: { status: 'rejected' },
      })
      return NextResponse.json({ success: true })
    }

    if (action === 'pending') {
      await db.reviewSubmission.update({
        where: { id },
        data: { status: 'pending' },
      })
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/reviews — delete a review submission.
 */
export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await request.json()
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })
    await db.reviewSubmission.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  }
}
