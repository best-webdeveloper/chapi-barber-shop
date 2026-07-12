'use client'

import { useState, useCallback, createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import { translations, type Locale } from '@/lib/translations'

interface LanguageContextValue {
  locale: Locale
  t: typeof translations.en
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'chapi-locale'

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Amharic removed — always English
  const [locale, setLocaleState] = useState<Locale>('en')

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState('en')
  }, [])

  const toggleLocale = useCallback(() => {
    setLocaleState('en')
  }, [])

  const value: LanguageContextValue = {
    locale,
    t: translations[locale],
    setLocale,
    toggleLocale,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

/**
 * Hook to access the current locale and translations.
 * Must be used within a LanguageProvider.
 */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    // Fallback for components used outside the provider (shouldn't happen in normal use)
    return {
      locale: 'en',
      t: translations.en,
      setLocale: () => {},
      toggleLocale: () => {},
    }
  }
  return ctx
}
