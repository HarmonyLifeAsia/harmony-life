'use client'

import { createContext, useContext, useEffect } from 'react'
import type { Dictionary } from '../_i18n/dictionaries'

interface LangContextValue {
  dict: Dictionary
  lang: string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({
  dict,
  lang,
  children,
}: {
  dict: Dictionary
  lang: string
  children: React.ReactNode
}) {
  // Root layout nie zna segmentu [lang], więc <html lang> ustawiamy tutaj (czytniki ekranu, tłumacz w przeglądarce).
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LangContext.Provider value={{ dict, lang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useDict(): Dictionary {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useDict must be used within LangProvider')
  return ctx.dict
}

export function useLocale(): string {
  const ctx = useContext(LangContext)
  return ctx?.lang ?? 'en'
}
