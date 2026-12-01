import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { hasLocale } from '../../_i18n/dictionaries'
import UbezpieczeniaContent from '../../ubezpieczenia/UbezpieczeniaContent'
import { plOnlyAlternates } from '../../_i18n/seo'

export const metadata: Metadata = {
  title: 'Ubezpieczenia podróżne i samochodowe',
  description: 'Zostajemy z Tobą po sprzedaży. Zanim wylecisz na Koh Samui lub odbierzesz auto — zabezpiecz się u naszego sprawdzonego partnera KioskPolis.pl. Polisa online w kilka minut.',
  alternates: plOnlyAlternates('/ubezpieczenia'),
}

export default async function UbezpieczeniaPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  if (lang !== 'pl') redirect('/pl/ubezpieczenia') // strona tylko po polsku
  return <UbezpieczeniaContent />
}
