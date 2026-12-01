import type { Metadata } from 'next'
import { locales, type Locale } from './dictionaries'
import { SITE_URL } from '../_data/site'

export const OG_LOCALE: Record<Locale, string> = { pl: 'pl_PL', en: 'en_US', de: 'de_DE' }

// Canonical i hreflang dla strony dostępnej w każdym języku; path bez prefiksu języka, np. '/guide'.
export function localizedAlternates(lang: Locale, path = ''): NonNullable<Metadata['alternates']> {
  const languages: Record<string, string> = {}
  for (const l of locales) languages[l] = `${SITE_URL}/${l}${path}`
  languages['x-default'] = `${SITE_URL}/pl${path}`
  return { canonical: `${SITE_URL}/${lang}${path}`, languages }
}

// Strona istniejąca tylko po polsku: warianty /en i /de wskazują na /pl.
export function plOnlyAlternates(path: string): NonNullable<Metadata['alternates']> {
  return { canonical: `${SITE_URL}/pl${path}` }
}
