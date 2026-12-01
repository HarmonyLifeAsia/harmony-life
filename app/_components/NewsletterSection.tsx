'use client'

import { useDict } from './LangProvider'
import NewsletterForm from './NewsletterForm'

export default function NewsletterSection() {
  const t = useDict().newsletterSection

  return (
    <section id="newsletter" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="border border-gold/30 rounded-xl bg-surface shadow-card px-6 py-12 sm:px-12 text-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">{t.eyebrow}</p>
          <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight mb-4">{t.title}</h2>
          <p className="text-ink/75 text-sm md:text-base leading-relaxed mb-8 max-w-xl mx-auto">{t.subtitle}</p>
          <div className="max-w-md mx-auto">
            <NewsletterForm size="large" />
          </div>
          <p className="text-ink/65 text-xs mt-4">{t.note}</p>
        </div>
      </div>
    </section>
  )
}
