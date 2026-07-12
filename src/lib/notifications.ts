import { db } from '@/lib/db'

/**
 * Sends a Telegram message notification via a bot webhook.
 * Reads `telegramBotToken` and `telegramChatId` from the settings table.
 * If not configured, this is a no-op.
 *
 * @param message - The text to send (supports Telegram Markdown).
 */
export async function sendTelegramNotification(message: string): Promise<void> {
  const [tokenSetting, chatSetting] = await Promise.all([
    db.setting.findUnique({ where: { key: 'telegramBotToken' } }),
    db.setting.findUnique({ where: { key: 'telegramChatId' } }),
  ])

  const token = tokenSetting?.value?.trim()
  const chatId = chatSetting?.value?.trim()

  if (!token || !chatId) return // Not configured

  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage`
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown',
      }),
      // Don't let a slow Telegram response block the request
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) {
      console.error('Telegram notification failed:', await res.text())
    }
  } catch (e) {
    // Notifications are best-effort; never fail the main operation
    console.error('Telegram notification error:', e instanceof Error ? e.message : e)
  }
}

/**
 * Formats a booking into a Telegram message.
 */
export function formatBookingMessage(data: {
  name: string
  phone: string
  service: string
  barber?: string | null
  date?: string | null
  time?: string | null
  notes?: string | null
}): string {
  const lines = [
    '💈 *New Booking Request*',
    '',
    `*Name:* ${escapeMd(data.name)}`,
    `*Phone:* ${escapeMd(data.phone)}`,
    `*Service:* ${escapeMd(data.service)}`,
  ]
  if (data.barber) lines.push(`*Barber:* ${escapeMd(data.barber)}`)
  if (data.date) lines.push(`*Date:* ${escapeMd(data.date)}`)
  if (data.time) lines.push(`*Time:* ${escapeMd(data.time)}`)
  if (data.notes) lines.push(`*Notes:* ${escapeMd(data.notes)}`)
  lines.push('', `_Submitted via chapibarber.shop_`)
  return lines.join('\n')
}

/**
 * Formats a review submission into a Telegram message.
 */
export function formatReviewMessage(data: {
  name: string
  role?: string | null
  content: string
  rating: number
}): string {
  const stars = '⭐'.repeat(data.rating)
  const lines = [
    '💬 *New Customer Review*',
    '',
    `*Name:* ${escapeMd(data.name)}`,
  ]
  if (data.role) lines.push(`*Role:* ${escapeMd(data.role)}`)
  lines.push(`*Rating:* ${stars}`)
  lines.push(`*Review:* "${escapeMd(data.content)}"`)
  lines.push('', `_Approve it in the admin panel → Reviews tab_`)
  return lines.join('\n')
}

/** Escape special Markdown characters for Telegram. */
function escapeMd(text: string): string {
  return text.replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1')
}
