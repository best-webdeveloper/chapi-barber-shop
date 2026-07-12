import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { createReadStream } from 'fs'
import { stat } from 'fs/promises'
import { join } from 'path'
import { Readable } from 'stream'

/**
 * POST /api/admin/download-source
 * Admin-only: downloads the pre-built complete source code ZIP.
 * Streams the file to avoid memory buffering issues.
 */
export async function POST() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const zipPath = join(process.cwd(), 'public', 'chapi-source.zip')
    const stats = await stat(zipPath)
    const stream = createReadStream(zipPath)
    const readable = Readable.toWeb(stream) as ReadableStream

    return new NextResponse(readable, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="chapi-barber-shop-source.zip"',
        'Content-Length': stats.size.toString(),
      },
    })
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: `Source zip not found. (${msg})` },
      { status: 500 }
    )
  }
}
