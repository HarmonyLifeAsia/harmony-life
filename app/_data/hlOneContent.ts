// Harmony Life One — gotowe, działające osiedle; trzy wille wracają do sprzedaży
// (dane Roberta 1.12.2026: wille nr 4, 6 i 10, każda 8,9 mln THB).
// Wzór jak OASIS_COPY: jeden obiekt na język, liczby wspólne. Zasada marki:
// bez obietnic zwrotu i procentów; przychód zależy od obłożenia, sezonu i kosztów.

export type HlOneLocale = 'pl' | 'en' | 'de'

export const HL_ONE_VILLAS = [4, 6, 10] as const

export interface HlOneCopy {
  eyebrow: string
  title: string
  intro: string
  villaLabel: string
  price: string
  state: string[]
  enquire: string
  opsTitle: string
  opsText: string
}

const pl: HlOneCopy = {
  eyebrow: 'Dostępne teraz',
  title: 'Trzy wille na sprzedaż',
  intro: 'Willa kupiona dziś wchodzi do puli najmu od dnia zakupu — bez czekania na budowę, odbiory i wyposażanie. Każda z trzech willi jest wybudowana, w pełni wyposażona i obecnie przyjmuje gości.',
  villaLabel: 'Willa nr',
  price: '8,9 mln THB',
  state: ['Wybudowana', 'Wyposażona', 'W najmie'],
  enquire: 'Zapytaj o willę',
  opsTitle: 'Osiedle, które działa od lat',
  opsText: 'Harmony Life One to nasz pierwszy projekt na Koh Samui, oddany i wynajmowany od lat. Zaplecze operacyjne jest na miejscu: zespół Harmony Life prowadzi obsługę gości, sprzątanie i serwis techniczny, kalendarz rezerwacji oraz rozliczenia z właścicielami. Kupujesz działający produkt z historią najmu, a nie plan. Przychód z najmu zależy od obłożenia, sezonu i kosztów.',
}

const en: HlOneCopy = {
  eyebrow: 'Available now',
  title: 'Three villas for sale',
  intro: 'A villa bought today enters the rental pool from the day of purchase — no construction, handover or furnishing to wait for. Each of the three villas is built, fully furnished and currently hosting guests.',
  villaLabel: 'Villa no.',
  price: '8.9M THB',
  state: ['Built', 'Furnished', 'In rental'],
  enquire: 'Enquire about a villa',
  opsTitle: 'An estate that has been running for years',
  opsText: 'Harmony Life One is our first project on Koh Samui, delivered and renting for years. The operations are already in place: the Harmony Life team runs guest service, cleaning and maintenance, the booking calendar and owner settlements. You buy a working product with a rental history, not a plan. Rental income depends on occupancy, season and running costs.',
}

const de: HlOneCopy = {
  eyebrow: 'Jetzt verfügbar',
  title: 'Drei Villen zum Verkauf',
  intro: 'Eine heute gekaufte Villa geht ab dem Kauftag in den Mietpool — ohne Bauzeit, Abnahme oder Einrichtung. Jede der drei Villen ist gebaut, komplett eingerichtet und empfängt derzeit Gäste.',
  villaLabel: 'Villa Nr.',
  price: '8,9 Mio. THB',
  state: ['Gebaut', 'Eingerichtet', 'In Vermietung'],
  enquire: 'Villa anfragen',
  opsTitle: 'Eine Anlage, die seit Jahren läuft',
  opsText: 'Harmony Life One ist unser erstes Projekt auf Koh Samui, übergeben und seit Jahren vermietet. Der Betrieb steht: Das Harmony-Life-Team übernimmt Gästebetreuung, Reinigung und Instandhaltung, den Buchungskalender und die Eigentümerabrechnungen. Sie kaufen ein laufendes Produkt mit Vermietungshistorie, kein Konzept. Die Mieteinnahmen hängen von Auslastung, Saison und laufenden Kosten ab.',
}

export const HL_ONE_COPY: Record<HlOneLocale, HlOneCopy> = { pl, en, de }
