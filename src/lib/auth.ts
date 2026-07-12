import { cookies } from 'next/headers'
import { createHmac } from 'crypto'
import { db } from './db'

const SESSION_COOKIE = 'chapi_admin_session'
// Secret used to sign the session token. Falls back to a default for dev.
const SECRET = process.env.ADMIN_SESSION_SECRET || 'chapi-barber-shop-secret-2024'

/**
 * Sign a payload using HMAC-SHA256.
 */
function sign(payload: string): string {
  return createHmac('sha256', SECRET).update(payload).digest('hex')
}

/**
 * Create a session token for the admin.
 */
export function createSessionToken(): string {
  const payload = `admin:${Date.now()}`
  const signature = sign(payload)
  return `${payload}.${signature}`
}

/**
 * Verify a session token is valid (signed with our secret).
 */
export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false
  const parts = token.split('.')
  if (parts.length !== 2) return false
  const [payload, signature] = parts
  const expected = sign(payload)
  // Constant-time comparison
  if (signature.length !== expected.length) return false
  let diff = 0
  for (let i = 0; i < signature.length; i++) {
    diff |= signature.charCodeAt(i) ^ expected.charCodeAt(i)
  }
  return diff === 0
}

/**
 * Check whether the current request is from an authenticated admin.
 * Reads the session cookie and verifies it.
 */
export async function isAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  return verifySessionToken(token)
}

/**
 * Verify the provided password matches the stored admin password.
 * Priority: ADMIN_PASSWORD env var > DB setting > default "chapi2024".
 */
export async function verifyPassword(password: string): Promise<boolean> {
  // If ADMIN_PASSWORD env var is set, it takes priority (great for Vercel).
  if (process.env.ADMIN_PASSWORD) {
    return password === process.env.ADMIN_PASSWORD
  }
  // Otherwise check the DB setting (editable in admin panel).
  const setting = await db.setting.findUnique({ where: { key: 'adminPassword' } })
  const stored = setting?.value || 'chapi2024'
  return password === stored
}

export const SESSION_COOKIE_NAME = SESSION_COOKIE
