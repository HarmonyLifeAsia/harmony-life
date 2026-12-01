import {
  OASIS_PROMO,
  formatMlnTHB,
  withOasisPromo,
  type OasisPromoCopy,
  type OasisPromoLocale,
} from '../_data/oasisPromo'

// Promocja Oasis: cztery wille Typu A po cenie promocyjnej (dane: oasisPromo.ts,
// teksty: dictionaries → oasisPromo). Blok na górze podstrony projektu oraz
// ramka z ceną regularną i promocyjną przy Typie A w sekcji rodzajów willi.

const labelCls = 'text-ink/40 text-[10px] tracking-widest uppercase mb-1'

export default function OasisPromo({ lang, c }: { lang: OasisPromoLocale; c: OasisPromoCopy }) {
  const t = (s: string) => withOasisPromo(s, lang)

  return (
    <div className="rounded-xl border border-gold/30 bg-surface shadow-card p-8">
      <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">{c.eyebrow}</p>
      <h2 className="font-serif text-3xl text-ink mb-4">{t(c.title)}</h2>
      <p className="text-ink/65 text-base leading-relaxed mb-8 max-w-2xl">{t(c.text)}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {OASIS_PROMO.villas.map((n) => (
          <div key={n} className="bg-sand rounded-xl p-5 text-center">
            <p className={labelCls}>{c.villaLabel}</p>
            <p className="font-serif text-5xl text-ink leading-none">{n}</p>
          </div>
        ))}
      </div>

      <dl className="grid grid-cols-2 gap-4 mt-6">
        <div>
          <dt className={labelCls}>{c.promoLabel}</dt>
          <dd className="font-serif text-2xl text-gradient-gold tabular-nums">{formatMlnTHB(OASIS_PROMO.priceTHB, lang)}</dd>
        </div>
        <div>
          <dt className={labelCls}>{c.regularLabel}</dt>
          <dd className="font-serif text-2xl text-ink/50 tabular-nums">{formatMlnTHB(OASIS_PROMO.regularTHB, lang)}</dd>
        </div>
      </dl>

      <p className="text-ink/45 text-xs leading-relaxed mt-6">{c.note}</p>

      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <a
          href="#enquire"
          className="inline-flex items-center justify-center bg-btn text-btn-text px-7 py-3.5 text-sm font-medium tracking-wider hover:bg-btn-hover transition-colors rounded-md cursor-pointer"
        >
          {c.enquire}
        </a>
        <a
          href={`#villa-${OASIS_PROMO.villaTypeId}`}
          className="inline-flex items-center justify-center border border-gold/30 text-ink/80 hover:text-gold hover:border-gold px-7 py-3.5 text-sm tracking-wider transition-colors rounded-md cursor-pointer"
        >
          {c.typeLink}
        </a>
      </div>
    </div>
  )
}

// Przy Typie A w sekcji „Rodzaje willi”: cena regularna obok promocyjnej.
export function OasisTypePromo({ lang, c }: { lang: OasisPromoLocale; c: OasisPromoCopy }) {
  return (
    <div className="mb-6 rounded-xl border border-gold/30 bg-sand p-5">
      <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">{c.eyebrow}</p>
      <dl className="grid grid-cols-2 gap-4">
        <div>
          <dt className={labelCls}>{c.regularLabel}</dt>
          <dd className="text-ink/60 text-lg tabular-nums">{formatMlnTHB(OASIS_PROMO.regularTHB, lang)}</dd>
        </div>
        <div>
          <dt className={labelCls}>{c.promoLabel}</dt>
          <dd className="text-gold text-lg font-medium tabular-nums">{formatMlnTHB(OASIS_PROMO.priceTHB, lang)}</dd>
        </div>
      </dl>
      <p className="text-ink/60 text-sm mt-3">{withOasisPromo(c.typeVillas, lang)}</p>
    </div>
  )
}
