import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '../../_i18n/dictionaries'
import GuideContent from '../../guide/GuideContent'
import { localizedAlternates, OG_LOCALE } from '../../_i18n/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const dict = await getDictionary(lang)
  return {
    title: dict.guide.metaTitle,
    description: dict.guide.heroSubtitle,
    alternates: localizedAlternates(lang, '/guide'),
    openGraph: { locale: OG_LOCALE[lang] },
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  return <GuideContent />
}
