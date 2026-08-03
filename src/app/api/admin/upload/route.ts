import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { randomBytes } from 'node:crypto'

/**
 * Admin image upload endpoint.
 *
 * Supports two backends:
 *  1. Vercel Blob (production / Vercel) — used automatically when
 *     BLOB_READ_WRITE_TOKEN is set. Returns a public https URL.
 *  2. Local filesystem fallback (dev) — saves to /public/uploads/ and
 *     returns a relative path that Next.js serves statically. This keeps
 *     uploads working locally even without a Blob token.
 *
 * Either way the response is `{ url }`, consumed by <ImageUpload />.
 */
export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let formData: FormData
    try {
      formData = await request.formData()
    } catch {
      return NextResponse.json(
        { error: 'Request must be multipart/form-data with a file field.' },
        { status: 400 }
      )
    }
    const file = formData.get('file')

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // 8 MB cap (matches the hint shown in the UI)
    const MAX_BYTES = 8 * 1024 * 1024
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'File too large (max 8MB)' }, { status: 413 })
    }

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/jpg']
    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported file type. Use JPG, PNG, WEBP or GIF.' },
        { status: 415 }
      )
    }

    // ---- Vercel Blob path (production) ----
    // When BLOB_READ_WRITE_TOKEN is set (Vercel project → Storage → Blob),
    // uploads go directly to Vercel Blob and return a public https URL.
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const { put } = await import('@vercel/blob')
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
      const pathname = `chapi-uploads/${Date.now()}-${randomBytes(6).toString('hex')}.${ext}`
      const blob = await put(pathname, file, {
        access: 'public',
        contentType: file.type,
        addRandomSuffix: false,
      })
      return NextResponse.json({ url: blob.url })
    }

    // ---- Local filesystem fallback (dev) ----
    const bytes = Buffer.from(await file.arrayBuffer())
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const filename = `${Date.now()}-${randomBytes(6).toString('hex')}.${ext}`
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadsDir, { recursive: true })
    await writeFile(join(uploadsDir, filename), bytes)
    // Return a root-relative path so it works under any deployment base path.
    return NextResponse.json({ url: `/uploads/${filename}` })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upload failed'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
