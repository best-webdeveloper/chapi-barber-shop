'use client'

import { useState, useEffect, useCallback } from 'react'
import type { SiteContent } from '@/lib/types'

/**
 * Fetches all site content from the public API and keeps it in state.
 * Provides a `refresh` function so the admin panel can force a reload
 * after edits.
 */
export function useContent() {
  const [content, setContent] = useState<SiteContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/content', { cache: 'no-store' })
      if (!res.ok) throw new Error('Failed to load content')
      const data = (await res.json()) as SiteContent
      setContent(data)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { content, loading, error, refresh }
}
