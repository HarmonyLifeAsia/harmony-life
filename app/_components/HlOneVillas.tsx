import { HL_ONE_COPY, HL_ONE_VILLAS, type HlOneLocale } from '../_data/hlOneContent'

// Harmony Life One: trzy gotowe wille w sprzedaży + akapit o działającym osiedlu.
// Sekcja na podstronie projektu, między przeglądem a listą cech.
export default function HlOneVillas({ lang }: { lang: HlOneLocale }) {
  const c = HL_ONE_COPY[lang]

  return (
    <div>
      <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">{c.eyebrow}</p>
      <h2 className="font-serif text-3xl text-ink mb-4">{c.title}</h2>
      <p className="text-ink/65 text-base leading-relaxed mb-8 max-w-2xl">{c.intro}</p>

      <div className="grid sm:grid-cols-3 gap-4">
        {HL_ONE_VILLAS.map((n) => (
          <div key={n} className="bg-surface shadow-card border border-gold/15 rounded-xl p-6">
            <p className="text-ink/65 text-[10px] tracking-widest uppercase mb-1">{c.villaLabel}</p>
            <p className="font-serif text-5xl text-ink leading-none mb-4">{n}</p>
            <p className="text-gold text-sm font-medium mb-4">{c.price}</p>
            <ul className="space-y-1.5">
              {c.state.map((s) => (
                <li key={s} className="flex items-center gap-2 text-ink/70 text-xs">
                  <svg className="w-3.5 h-3.5 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <a href="#enquire" className="inline-flex items-center gap-1.5 mt-6 text-gold hover:text-gold-light text-sm transition-colors cursor-pointer">
        {c.enquire}
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </a>

      <div className="mt-10 border-l-2 border-gold/40 pl-6">
        <p className="font-serif text-2xl text-ink mb-3">{c.opsTitle}</p>
        <p className="text-ink/65 text-base leading-relaxed">{c.opsText}</p>
      </div>
    </div>
  )
}
