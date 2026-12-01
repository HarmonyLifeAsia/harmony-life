'use client'

import NotFoundView from '../_components/NotFoundView'
import { useDict, useLocale } from '../_components/LangProvider'

export default function LangNotFound() {
  const dict = useDict()
  const lang = useLocale()
  return <NotFoundView lang={lang} title={dict.notFound.title} subtitle={dict.notFound.subtitle} cta={dict.notFound.cta} />
}
