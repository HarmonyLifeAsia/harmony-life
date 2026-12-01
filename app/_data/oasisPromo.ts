// Promocja Oasis (decyzja Roberta 1.12.2026): cztery wille jednosypialniowe
// Typu A o najwyższych numerach na osiedlu po 5,5 mln THB zamiast 6,2 mln.
// Numery z panelu HLOASIS (stan 1.12.2026): Typ A to wille 27–52, dostępne
// były 31–37 i 39–51 (38 i 52 sprzedane), więc cztery najwyższe to 48–51.
// Zmiana numerów lub kwot: tylko tutaj. Teksty: dictionaries/*.json →
// "oasisPromo" ({villas}, {price}, {regular} podstawia withOasisPromo) oraz
// projectContent["harmony-life-oasis"] (priceFrom i promoNote z kwotami
// wpisanymi literalnie, jak w pozostałych projektach). Słowo „cztery”
// jest w tekstach, więc przy innej liczbie willi trzeba je poprawić.

export const OASIS_PROMO = {
  villas: [48, 49, 50, 51],
  priceTHB: 5_500_000,
  regularTHB: 6_200_000,
  villaTypeId: '1bed-a', // id typu w OASIS_VILLAS (oasis.ts)
}

export type OasisPromoLocale = 'pl' | 'en' | 'de'

// Kształt sekcji "oasisPromo" w słownikach.
export interface OasisPromoCopy {
  eyebrow: string
  title: string
  text: string
  villaLabel: string
  promoLabel: string
  regularLabel: string
  note: string
  enquire: string
  typeLink: string
  sidebar: string
  typeVillas: string
}

const TAG: Record<OasisPromoLocale, string> = { pl: 'pl-PL', en: 'en-GB', de: 'de-DE' }

// 5 500 000 → „5,5 mln THB” / "5.5M THB" / „5,5 Mio. THB” (jak HL_ONE_COPY.price).
export function formatMlnTHB(thb: number, lang: OasisPromoLocale): string {
  const n = (thb / 1_000_000).toLocaleString(TAG[lang], { maximumFractionDigits: 2 })
  return lang === 'en' ? `${n}M THB` : lang === 'de' ? `${n} Mio. THB` : `${n} mln THB`
}

// „48, 49, 50 i 51” / "48, 49, 50 and 51" / „48, 49, 50 und 51”.
export function oasisPromoVillas(lang: OasisPromoLocale): string {
  return new Intl.ListFormat(TAG[lang], { type: 'conjunction' }).format(OASIS_PROMO.villas.map(String))
}

export function withOasisPromo(text: string, lang: OasisPromoLocale): string {
  return text
    .replace(/\{villas\}/g, oasisPromoVillas(lang))
    .replace(/\{price\}/g, formatMlnTHB(OASIS_PROMO.priceTHB, lang))
    .replace(/\{regular\}/g, formatMlnTHB(OASIS_PROMO.regularTHB, lang))
}
