import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { sendTelegramNotification, formatReviewMessage } from '@/lib/notifications'

/**
 * POST /api/reviews — public endpoint for submitting a customer review.
 * Creates a pending ReviewSubmission for admin moderation.
 */
export async function POST(request: Request) {
  try {
    const data = await request.json()

    const name = String(data.name ?? '').trim()
    const content = String(data.content ?? '').trim()

    if (!name || !content) {
      return NextResponse.json(
        { error: 'Name and review content are required' },
        { status: 400 }
      )
    }

    if (name.length > 100) {
      return NextResponse.json({ error: 'Name too long' }, { status: 400 })
    }

    if (content.length > 1000) {
      return NextResponse.json({ error: 'Review too long (max 1000 chars)' }, { status: 400 })
    }

    const rating = Math.min(5, Math.max(1, Number(data.rating) || 5))
    const role = data.role ? String(data.role).slice(0, 100) : null

    const submission = await db.reviewSubmission.create({
      data: {
        name,
        role,
        content,
        rating,
        status: 'pending',
      },
    })

    // Send Telegram notification (best-effort)
    void sendTelegramNotification(
      formatReviewMessage({ name, role, content, rating })
    )

    return NextResponse.json({ success: true, id: submission.id })
  } catch (e) {
    console.error('Review submission failed:', e)
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 })
  }
}
