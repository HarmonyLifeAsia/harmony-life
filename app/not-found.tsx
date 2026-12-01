'use client'

import { usePathname } from 'next/navigation'
import NotFoundView from './_components/NotFoundView'

// Teksty jak w dictionaries/*.json → notFound (tu bez dostępu do słownika, bo ten layout nie zna języka).
const COPY = {
  pl: { title: 'Strona nie znaleziona', subtitle: 'Szukana strona nie istnieje.', cta: 'Wróć na stronę główną' },
  en: { title: 'Page not found', subtitle: "The page you're looking for doesn't exist.", cta: 'Return Home' },
  de: { title: 'Seite nicht gefunden', subtitle: 'Die gesuchte Seite existiert nicht.', cta: 'Zur Startseite' },
} as const

export default function NotFound() {
  const pathname = usePathname() ?? ''
  const seg = pathname.split('/')[1]
  const lang = seg === 'en' || seg === 'de' ? seg : 'pl'
  return <NotFoundView lang={lang} {...COPY[lang]} />
}
