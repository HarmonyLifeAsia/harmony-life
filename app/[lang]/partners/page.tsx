import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '../../_i18n/dictionaries'
import { localizeProject } from '../../_data/localizeProject'
import { partnerProjects, withRates } from '../../_data/partners'
import { visibleProjects } from '../../_data/projects'
import PartnersContent from '../../partners/PartnersContent'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const dict = await getDictionary(lang)
  return {
    title: dict.partners.metaTitle,
    description: withRates(dict.partners.metaDescription, lang),
    // Strona ukryta z menu (1.12.2026): dostępna tylko z bezpośredniego linku, bez indeksowania.
    robots: { index: false, follow: false },
  }
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const list = partnerProjects.map((p) => localizeProject(p, dict))
  const soldOut = visibleProjects.filter((p) => p.status === 'Sold Out').map((p) => localizeProject(p, dict))
  return <PartnersContent projects={list} soldOut={soldOut} />
}
