import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'

/**
 * POST /api/admin/upload
 * Handles image uploads for the admin panel.
 *
 * Production (Supabase Storage):
 *   If SUPABASE_SERVICE_ROLE_KEY is set, uploads go to Supabase Storage.
 *   The bucket name is read from SUPABASE_STORAGE_BUCKET (default: "chapi-uploads").
 *
 * Local dev (no Supabase):
 *   Falls back to saving to /public/uploads/ on the local filesystem.
 *   This only works in local dev — Vercel's filesystem is read-only at runtime.
 */
export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPG, PNG, WEBP, and GIF are allowed.' },
        { status: 400 }
      )
    }

    // Validate file size (8MB max)
    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large. Maximum 8MB.' }, { status: 400 })
    }

    // --- Supabase Storage path (production) ---
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'chapi-uploads'

    if (serviceKey && supabaseUrl) {
      const { createClient } = await import('@supabase/supabase-js')
      const supabase = createClient(supabaseUrl, serviceKey, {
        auth: { persistSession: false },
      })

      // Generate a unique filename preserving extension
      const ext = file.name.split('.').pop() || 'png'
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
      const filePath = `uploads/${fileName}`

      const buffer = Buffer.from(await file.arrayBuffer())

      const { error } = await supabase.storage
        .from(bucket)
        .upload(filePath, buffer, {
          contentType: file.type,
          upsert: false,
        })

      if (error) {
        console.error('[upload] Supabase error:', error.message)
        return NextResponse.json(
          { error: `Upload failed: ${error.message}` },
          { status: 500 }
        )
      }

      // Get the public URL
      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(filePath)
      return NextResponse.json({ url: urlData.publicUrl })
    }

    // --- Local filesystem fallback (dev only) ---
    const fs = await import('fs/promises')
    const path = await import('path')

    const bytes = await file.arrayBuffer()
    const ext = file.name.split('.').pop() || 'png'
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

    // Save to public/uploads/
    const uploadDir = path.join(process.cwd(), 'public', 'uploads')
    await fs.mkdir(uploadDir, { recursive: true })
    const filePath = path.join(uploadDir, fileName)
    await fs.writeFile(filePath, Buffer.from(bytes))

    return NextResponse.json({ url: `/uploads/${fileName}` })
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    console.error('[upload] Error:', msg)
    return NextResponse.json({ error: `Upload failed: ${msg}` }, { status: 500 })
  }
}