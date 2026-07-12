import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { sendTelegramNotification, formatBookingMessage } from '@/lib/notifications'

/**
 * POST /api/bookings — public endpoint for submitting a booking request.
 * No auth required (it's the public form).
 */
export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Basic validation
    const name = String(data.name ?? '').trim()
    const phone = String(data.phone ?? '').trim()
    const service = String(data.service ?? '').trim()

    if (!name || !phone || !service) {
      return NextResponse.json(
        { error: 'Name, phone, and service are required' },
        { status: 400 }
      )
    }

    if (name.length > 100 || phone.length > 30) {
      return NextResponse.json(
        { error: 'Input too long' },
        { status: 400 }
      )
    }

    const barber = data.barber ? String(data.barber).slice(0, 100) : null

    const booking = await db.booking.create({
      data: {
        name,
        phone,
        service,
        barber,
        date: data.date ? String(data.date) : null,
        time: data.time ? String(data.time) : null,
        notes: data.notes ? String(data.notes).slice(0, 500) : null,
        status: 'pending',
      },
    })

    // Send Telegram notification (best-effort, never blocks/fails the request)
    void sendTelegramNotification(
      formatBookingMessage({
        name,
        phone,
        service,
        barber,
        date: data.date ? String(data.date) : null,
        time: data.time ? String(data.time) : null,
        notes: data.notes ? String(data.notes).slice(0, 500) : null,
      })
    )

    return NextResponse.json({ success: true, id: booking.id })
  } catch (e) {
    console.error('Booking creation failed:', e)
    return NextResponse.json({ error: 'Failed to submit booking' }, { status: 500 })
  }
}
