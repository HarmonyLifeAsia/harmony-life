# Audyt harmonylife.co, noc 1/2.12.2026

Audyt produkcji (stan po wdrożeniu `02e0e42`, 1.12.2026 wieczorem) według protokołu UX Audit, dopasowanego do strony marketingowej bez logowania. Wszystkie poprawki są w osobnych commitach na `main`, **wdrożone 2.12.2026 ok. 10:00** po „publikuj” Roberta (szczegóły i weryfikacja produkcji w sekcji „Wdrożenie” na końcu). Otwarte pozostają decyzje biznesowe z sekcji „Decyzje na rano”.

## Werdykt

```
WERDYKT (produkcja 1.12.2026):  FAIL
   po poprawkach (wdrożone 2.12.2026):         CONDITIONAL PASS

Persona:  inwestor indywidualny 45–60 lat z Polski (warianty EN i DE), rozważa willę na
          Koh Samui jako lokatę; czyta wieczorem na iPadzie lub telefonie; ostrożny wobec
          zagranicznych nieruchomości; szuka ceny, statusu, formy własności i prostego kontaktu.
          Dodatkowo soczewka „pierwszy raz na stronie” na każdej podstronie.

Zakres:   50 tras × 1440 px (headless Chrome: konsola, sieć, axe-core, układ, wydajność,
          zrzuty całych stron); crawler 53 adresów, 179 zasobów, 32 linki zewnętrzne;
          5 tras × 375 px; przejście ręczne w panelu przeglądarki (PL/EN/DE): strona główna,
          Kontakt, Oasis, Przewodnik, 404, menu mobilne, baner cookies, przełącznik języka;
          przegląd treści 47 stron przez osobnego agenta.

Bramki twarde (produkcja → po poprawkach):
  błędy konsoli            0 → 0            ✓
  ostrzeżenia konsoli     84 → 0 (+1 allowlist: 'web-share' z iframe YouTube)   ✗ → ✓
  sieć 5xx                 0 → 0            ✓
  404 na zasobach          0 → 0            ✓   (179 obrazów, wideo, PDF, manifest)
  przepełnienia układu     0 → 0            ✓   (1440 i 375 px)
  axe Critical             0 → 0            ✓
  axe Serious          3 032 → 0 na ponownie zmierzonych trasach (/pl 92→0, Oasis 209→0,
                       Przewodnik 38→0, O nas 32→0; pozostałe trasy używają tych samych
                       tokenów i klas)                    ✗ → ✓ po przyjęciu commitu kontrastu
  CLS                  0,000                ✓
  INP                  16–40 ms             ✓
  LCP                  strona główna 1440 px: 1,06 s (czysty pomiar produkcji, zimna pamięć),
                       do 15 s w serii z równoległymi pobraniami wideo; 375 px: 0,4 s (poster) ✓
  Build produkcyjny    `npm run build` po wszystkich commitach: bez błędów, 62 strony statyczne ✓

Ustalenia:  Krytyczne 1 · Wysokie 10 · Średnie 13 · Niskie 8   (wagi po samokrytyce, patrz niżej)
Naprawione tej nocy: 18 ustaleń (16 w całości, 2 częściowo) w 18 commitach. Do decyzji Roberta: 11 punktów.

TOP 5 (wpływ × łatwość):
  1. W1  Każda podstrona miała canonical „/” i hreflang na strony główne → dla Google
         duplikaty strony głównej. Naprawione.
  2. K1  Piksel Meta startował przed zgodą i mimo „Odrzuć”. Naprawione (decyzja: zostawić).
  3. W2+W3  Cztery martwe linki w stopce na każdej stronie i surowa strona 404. Naprawione.
  4. W9  Promocja „5,5 mln” obok planu osiedla z panelu, który dla willi 48–51 pokazuje
         6,2 mln. Do zmiany w panelu HLOASIS (Robert).
  5. W4  3 023 fragmenty tekstu poniżej kontrastu 4,5:1 (złoto 3,95:1, szarości 1,7–4,3:1).
         Naprawione osobnym commitem do akceptacji wizualnej.
```

## Co działa dobrze (sprawdzone, z dowodem)

- Wszystkie 53 adresy odpowiadają 200 (poza celowym 404), 179 zasobów 200, 32 linki zewnętrzne działają (KioskPolis zwraca 403 tylko botom; w przeglądarce otwiera kalkulator z „Programem Partnerskim”).
- Formularz kontaktowy: walidacja natywna blokuje wysyłkę przy złym e-mailu, zero żądań do Web3Forms, komunikat po polsku (zrzut 15:21 UTC). Klucz Web3Forms w formularzu to ten sam co dla Klubu Inwestora (odbiorca robert@harmonylife.asia wg notatek z września).
- Newsletter: `/api/newsletter` skonfigurowany (400 „invalid-email” na zły adres, 405 na GET); wysyłki testowej nie robiłem, żeby nie tworzyć rekordu w CRM.
- API jednostek Oasis i Solaya odpowiadają danymi z panelu; plan osiedla pokazuje 53 wille z cenami.
- Lightbox galerii: otwarcie, licznik „1 / 6”, blokada przewijania, Escape zamyka i przywraca stan.
- Przełącznik języka zachowuje ścieżkę (`/pl/guide` → `/en/guide` → `/de/guide`).
- Menu mobilne: 4 linki, Calendly, przełącznik języka, blokada przewijania tła; zamyka się.
- Konsola bez błędów JS na 50 trasach; CLS 0 wszędzie; brak przepełnień poziomych przy 1440 i 375 px; brak obrazów bez `alt`.
- Słowniki PL/EN/DE kompletne (636 kluczy w każdym), bez polskich zdań w EN/DE poza nazwiskami.

## Naprawione tej nocy (lokalny `main`, od `48fd5e6` w górę)

Każda poprawka to osobny commit, więc każdą można cofnąć jednym `git revert <hash>`.

| Commit | Co | Ustalenie |
|---|---|---|
| `48fd5e6` | (sesja potomna, przed audytem) Solaya bez własnej strony, formularz bez Solayi, kampania i Klub bez Solayi, liczniki i podtytuły zgodne ze stanem | W10 |
| `fc95980` | SEO: canonical i hreflang per strona (pl/en/de + x-default), adres www, tytuły bez „| Harmony Life | Harmony Life”, opisy meta O nas/Kontakt w języku strony, og:image i og:locale projektów, sitemap bez stron noindex i z hreflang | W1, S2 |
| `b8e874f` | `<html lang>` zgodny z wersją językową | S1 |
| `7a36ac3` | Strona 404 w stylu serwisu, PL/EN/DE, status 404 | W3 |
| `b1be730` | Stopka: ikony social tylko z prawdziwym adresem (`SOCIAL_LINKS` w `site.ts`), „Regulamin” ukryty | W2 |
| `e833859` | Piksel Meta dopiero po „Akceptuj”; bez piksela `<noscript>` | K1 |
| `e0ebde2` | YouTube: `origin` w playerVars, host youtube-nocookie | W5 |
| `ba8c1a8` | Nagłówek bez animacji wejścia zależnej od JS | W6 |
| `780c64c` | Galeria HL One/Hill/Hill 2: lazy loading miniatur | S5 |
| `51e2dd9` | Polityka prywatności bez zagnieżdżonego `<main>` | N2 |
| `da5e30e` | Nagłówki bezpieczeństwa (nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy) | S13 |
| `0130f24` | Literówki PL („wyspiarz”, „zawodził”, „naturalnej”, „luka na rynku”) i kalki DE | N1 |
| `970002c` | Przewodnik: „wille” zamiast „wille i apartamenty” | N1 |
| `7abf664` | Formularz: Hill 2 zamiast wyprzedanego Hill | S7 |
| `058af31` | O nas: bez „Team Member” ×3 i „Registration TBA” | W8 |
| `6f5e333` | Plan osiedla Oasis po angielsku i niemiecku; „Dzierżawa / rok” zamiast „Leasing / rok” | W7 |
| `a928deb` | Landing kampanii: Oasis „od 5,5 mln THB”, HL One „w najmie, trzy wille wracają do sprzedaży” | W10 |
| `cfdca87` | Klub, ubezpieczenia, poradnik: `/en` i `/de` przekierowują na `/pl` | S3 |
| `9882a80` | Kontrast AA: złoto `#8F7140` → `#7C6136`, minimum 65 % krycia tekstu (228 zamian w 38 plikach), pasek promocji `#B05A18`, napis w planie osiedla, komórki tabeli przewodnika, linki w polityce podkreślone | W4, N2 |

Weryfikacja na serwerze deweloperskim (curl + panel przeglądarki): nagłówki obecne, canonical `https://www.harmonylife.co/pl`, cztery znaczniki hreflang, tytuł „Investor Guide | Harmony Life Koh Samui”, og:image Oasis, 404 ze statusem 404 i tekstem PL/DE, przekierowania 307, „Estate plan” na `/en`, karty zespołu bez placeholderów, opcje formularza (Hill 2, Oasis, One), sitemap 27 adresów z 81 wpisami hreflang; przed zgodą `fbq` niezdefiniowane, po „Akceptuj” piksel aktywny; `lang="en"` na `/en/guide`; ostrzeżenia postMessage zniknęły. Typy i lint czyste po każdej grupie.

## Decyzje na rano

1. **Publikacja.** Lokalny `main` jest 20 commitów przed produkcją (`48fd5e6` + 18 poprawek + raport). Jedno „publikuj” wdraża całość; jeśli któryś punkt niżej ma zostać cofnięty, podaj numer, zrobię `git revert` przed wdrożeniem.
2. **Kontrast (commit kontrastu).** Złoto w tekście jest ciemniejsze, a drobne szare napisy (etykiety kart, stopka, podpisy) wyraźniejsze. Zrzuty przed/po: `docs/audyt/zrzuty/`. Zostawić czy cofnąć?
3. **Piksel po zgodzie (`e833859`).** Zgodne z RODO i z tym, co obiecuje baner, ale Meta dostanie mniej danych z wizyt osób, które klikną „Odrzuć” lub nic nie klikną. Zostawić?
4. **Ikony social.** Potrzebne adresy: Instagram (kandydaci: `instagram.com/harmonylife.asia` z serwisu najmu, `instagram.com/robert_samui` ze strony Solaya), Facebook, LinkedIn. Wpisuję do `SOCIAL_LINKS` w `app/_data/site.ts`; bez adresu ikona pozostaje ukryta. „Regulamin” wraca, gdy powstanie strona.
5. **Panel HLOASIS.** Plan osiedla na stronie pokazuje dla willi 48–51 „od ฿6 200 000” obok promocji 5,5 mln (to miałeś zmienić). Do potwierdzenia też: liczba willi 3-sypialniowych (strona Oasis: 4, model: 5, razem 52 vs 53) oraz statusy „sprzedane” (plan: 0, model: 12).
6. **Procenty rentowności.** `/projects/harmony-life-oasis/model` podaje „Zwrot netto 11,5 % → 17,2 %”, `/kampania_1` „w scenariuszu górnym ok. 20 % netto rocznie”. Wbrew zasadzie „bez procentów bez akceptacji prawnika”. Opcje: zostawić po akceptacji prawnika, zastąpić kwotami w THB bez %, albo noindex na model.
7. **Harmony Life One: karta faktów.** Brakuje formy własności i pozostałego okresu dzierżawy, informacji czy 8,9 mln zawiera wyposażenie, warunków płatności za gotową willę i choć jednej liczby z historii najmu; „Powierzchnia działki: Nie dotyczy” wygląda jak błąd.
8. **Wideo.** Strona główna pobiera na desktopie cztery pliki `tour-1..4.mp4` (33 MB), na telefonie `tour-all.mp4` (10 MB) z autoodtwarzaniem; `/kampania_1` ma `kampania.mp4` 77 MB. Zgoda na kompresję (720p, CRF 28, ok. 60–70 % mniej) bez zauważalnej straty w tle?
9. **Polityka prywatności** istnieje tylko po polsku, a formularze zbierają dane klientów EN/DE. Tłumaczenie do zlecenia (prawnik lub tłumacz).
10. **Zespół na O nas.** Trzy role są, brakuje nazwisk (dyrektor sprzedaży, dyrektor ds. budowlanych, zarządca nieruchomości). Podaj, wpiszę.
11. **Drobne fakty do potwierdzenia:** Hill 2 „jeszcze przestronniejsze” przy 200 m² (Hill: 240 m²); numer rejestru `0845567021090` (Oasis, użyty na O nas) vs `08455670210090` i inny adres w polityce prywatności; dorobek „150+ projektów w Warszawie” vs „100+ mieszkań, 2 osiedla”; „10+ lat” vs „kariera od początku lat 2000”; „Consultations in Polish” na EN/DE vs „w wybranym przez Ciebie języku” na Kontakt; progi budżetu w zł (dwa różne zestawy) przy cenach w THB; „ok. 20 %” patrz pkt 6; hasła „luksus”, „raj” (tytuł O nas, pasek marquee) wbrew zasadom marki; `/poradnik` (instrukcja budowy stron z AI) publicznie pod harmonylife.co, bez linków.

## Ustalenia

Waga: K krytyczne, W wysokie, S średnie, N niskie. Status: ✓ naprawione (commit), ◐ częściowo, ✗ otwarte (decyzja).

| ID | Waga | Gdzie | Co zaobserwowałem | Jak odtworzyć | Oczekiwane | Miejsce w kodzie | Status |
|---|---|---|---|---|---|---|---|
| K1 | K | wszystkie strony | `fbevents.js`, PageView i cookie `_fbp` przed decyzją w banerze; po „Odrzuć” piksel dalej aktywny (15:17:55 UTC, `/pl/contact`: `fbq=function`, 1 żądanie `facebook.com/tr`) | wyczyść localStorage, wejdź na `/pl`, sprawdź `document.cookie` | brak żądań do Facebooka do czasu „Akceptuj” | `app/layout.tsx` (Script afterInteractive) | ✓ `e833859` |
| W1 | W | 44 podstrony | `<link rel=canonical href="https://harmonylife.co/">` i hreflang na `/pl` `/en` `/de` na każdej podstronie; adresy bez www (apex → 308) | `curl -s https://www.harmonylife.co/pl/guide \| grep canonical` | canonical własny, hreflang per strona, www | `app/layout.tsx` alternates | ✓ `fc95980` |
| W2 | S | stopka, każda strona | Instagram, Facebook, LinkedIn, Regulamin → `href="#"` (4 × 53 strony) | klik w ikonę: strona skacze do góry | prawdziwy adres albo brak ikony | `Footer.tsx:9-13,94` | ✓ `b1be730` (adresy do podania) |
| W3 | W | `/pl/nie-ma-takiej-strony` | „404: This page could not be found.” bez nawigacji, tytuł „Villas & Apartments” | wejdź na dowolny zły adres | strona 404 w języku, z powrotem | brak `not-found.tsx` | ✓ `7a36ac3` |
| W4 | W | 50 tras | axe `color-contrast` serious: 3 023 węzły (home 93, Oasis 210, model 137); `text-ink/30` = 1,9:1, `/50` = 3,2:1, `/60` = 4,3:1, złoto `#8F7140` = 3,95:1 na lnie | axe.run na `/pl` | ≥ 4,5:1 dla tekstu | `globals.css` token gold; 220 użyć `text-ink/20–60` | ✓ commit kontrastu (do akceptacji) |
| W5 | W | strona główna, desktop | 71 ostrzeżeń „Failed to execute postMessage … youtube.com” na `/pl`, 84 łącznie | otwórz konsolę na `/pl` | 0 ostrzeżeń | `HeroVideo.tsx`, `LoopingVideo.tsx` (brak `origin`) | ✓ `e0ebde2` |
| W6 | W | 375 px, `/pl` | 5 s po załadowaniu logo na y = −79 px, brak przycisku menu (nagłówek `initial y:-100, opacity:0` do hydratacji) | iPad/telefon, wolne łącze, pierwsze 5 s | nagłówek od pierwszej klatki | `Navigation.tsx` motion.header | ✓ `ba8c1a8` |
| W7 | W | `/en`, `/de` Oasis | „Plan osiedla · Wszystkie 53 · Dostępna · Willa 1 · Cena od · Leasing / rok” po polsku | `/en/projects/harmony-life-oasis`, sekcja planu | etykiety w języku strony | `HarmonyVillaMap.tsx` | ✓ `6f5e333` |
| W8 | S | `/pl/about` | trzy karty „Team Member”, „Thai Company Registration TBA” | sekcja zespołu i dane spółki | nazwiska albo same role; numer rejestru | `AboutContent.tsx:36-40,246` | ✓ `058af31` (nazwiska do podania) |
| W9a | W | Oasis PL/EN/DE | promocja „4 wille Typu A po 5,5 mln” obok planu z panelu: wille 48–51 „od ฿6 200 000” | sekcja promocji i plan osiedla (15:28 UTC) | jedna cena | panel HLOASIS (ceny jednostek), `oasisPromo.ts` | ✗ decyzja 5 (Robert w panelu) |
| W9b | S | Oasis vs model | typy willi na stronie Oasis sumują się do 52 (3 syp.: 4), w modelu do 53 (3 syp.: 5) | porównanie sekcji „Rodzaje willi” z tabelą modelu | 53 | `oasisContent.ts`, `oasisModelContent.ts` | ✗ decyzja 5 |
| W9c | S | plan vs model | plan osiedla „Sprzedana 25” (dane z panelu), model „12 sprzedanych”, karta „Jednostki 53” | plan osiedla, model, karta projektu | jedno źródło statusów | panel vs `oasisModelContent.ts`, `projects.ts` | ✗ decyzja 5 |
| W10 | W | produkcja | „Sześć projektów… po apartamenty”, licznik „5”, Solaya w formularzu, Klubie i kampanii, strona Solaya z „15–19 % zwrotu netto” | `/pl` sekcja projektów; `/pl/contact` select | cztery projekty, bez Solayi | słowniki, `FilmContent.tsx`, `MembershipContent.tsx` | ✓ `48fd5e6` + `a928deb` |
| S1 | S | `/en/*`, `/de/*` | `<html lang="pl">` | `document.documentElement.lang` na `/en` | `en` / `de` | `app/layout.tsx` | ✓ `b8e874f` |
| S2 | S | podstrony | tytuł „Harmony Life Oasis \| Harmony Life \| Harmony Life Koh Samui”; opis meta po angielsku na `/pl/about`, `/pl/contact`, `/de/*`; strony projektów bez og:image; sitemap z `/partners` (noindex) i `/privacy` | crawler, sekcja „Tytuły / opisy” | marka raz; opis w języku; og:image | `generateMetadata` stron | ✓ `fc95980` (ten sam commit co W1) |
| S3 | S | `/en`, `/de` × Klub, ubezpieczenia, poradnik, polityka | polska treść pod obcojęzyczną nawigacją | `/en/ubezpieczenia` | przekierowanie na `/pl`; polityka przetłumaczona | strony `[lang]/…` | ◐ `cfdca87`; polityka: decyzja 9 |
| S4 | S | strona główna, kampania | `tour-1..4.mp4` 12,2 + 8,4 + 5,9 + 6,5 MB (desktop), `tour-all.mp4` 10,4 MB autoplay (telefon), `kampania.mp4` 77 MB | zakładka Sieć po wejściu na `/pl` | ≤ 3 MB na telefonie | `public/video-tour`, `public/video` | ✗ decyzja 8 |
| S5 | S | Hill, HL One, Hill 2 | galeria bez lazy loading: Hill pobiera 5,4 MB (zdjęcia z budowy ~1 MB każde) | Sieć na `/pl/projects/harmony-life-hill` | miniatury przy przewijaniu; pliki ≤ 300 kB | `GalleryLightbox.tsx` | ✓ `780c64c`; zdjęcia: zalecenie |
| S6 | W | `/model`, `/kampania_1` | „Zwrot netto 11,5 % → 14,7 %”, „12,6 % → 16 %”, „14,3 % → 17,2 %”, „Dochód (zysk operacyjny)”; „ok. 20 % netto rocznie” | treść stron | zgodnie z zasadą marki po akceptacji prawnika | `oasisModelContent.ts`, `FilmContent.tsx:57` | ✗ decyzja 6 |
| S7 | S | formularze | „Harmony Life Hill” (sprzedany) w wyborze inwestycji, brak Hill 2; progi „do 500 tys zł … powyżej 2 mln zł” (home) vs „do 700 tys. … powyżej 3 mln” (kampania), ceny w THB | `/pl/contact` select | aktualne projekty; jedna skala | `ContactForm.tsx`, słowniki | ◐ `7abf664`; progi: decyzja 11 |
| S8 | S | Hill 2 | „5 jeszcze przestronniejszych willi premium” przy 200 m², Hill ma 240 m² | strona Hill 2, dane | spójny opis | `projects.ts`, słowniki | ✗ decyzja 11 |
| S9 | S | O nas vs polityka | rejestr `0845567021090` vs `08455670210090` (14 cyfr), adresy „120/12 Moo 1” vs „23/573, Moo 4” | obie strony | jeden numer i adres | `AboutContent.tsx`, `privacy/page.tsx` | ✗ decyzja 11 |
| S10 | S | home, O nas, kampania | „150+ projektów w Warszawie” vs „100+ mieszkań, 2 osiedla domów”; „10+ lat” vs „od początku lat 2000” | porównanie stron | jedne liczby | słowniki | ✗ decyzja 11 |
| S11 | S | `/en`, `/de` home | „Consultations in Polish”, „community of Polish entrepreneurs” | sekcja korzyści | język konsultacji zgodny z Kontakt | `hero.feature2` w słownikach | ✗ decyzja 11 |
| S12 | W | HL One | brak formy własności, okresu dzierżawy, wyposażenia w cenie, płatności; „Powierzchnia działki: Nie dotyczy” | strona HL One | karta faktów jak dla Oasis | `hlOneContent.ts` | ✗ decyzja 7 |
| S13 | S | wszystkie | tylko HSTS; brak nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy (ustalenie ogólne, niezależne od persony) | `curl -I` | nagłówki ustawione | `next.config.ts` | ✓ `da5e30e` |
| N1 | N | O nas PL, DE; przewodnik | „wysparz”, „który zawodziło”, „w naturalnym wspaniałości”, „niedosłużony rynek”; DE „etwas Ihres Würdiges”, „Nicht-Verhandlungsgegenstände”; „willi i apartamentów” | treść | poprawna polszczyzna i niemiecki | słowniki | ✓ `0130f24`, `970002c` |
| N2 | N | polityka prywatności | `<main>` w `<main>` (3 reguły axe); linki mailto w tekście bez podkreślenia (9 węzłów) | axe na `/pl/privacy` | jeden main; linki rozróżnialne | `privacy/page.tsx` | ✓ `51e2dd9` + commit kontrastu |
| N3 | N | telefon i lightbox | baner cookies (`z-[9999]`) zasłania sticky CTA i dolną część lightboxa do czasu decyzji | otwórz galerię przed decyzją | baner poniżej modali albo mniejszy | `CookieBanner.tsx` | ✗ niska waga, nie zmieniane |
| N4 | N | home PL/DE | przyciski karuzeli opinii `aria-label="Testimonial 1"` po angielsku | czytnik ekranu | etykieta w języku | sekcja opinii | ✗ nie zmieniane |
| N5 | N | home, telefon | ostrzeżenie Next: poster hero `sizes="100vw"` przy mniejszej szerokości | konsola dev | poprawne `sizes` | `Hero.tsx` | ✗ nie zmieniane |
| N6 | N | home, desktop | „Unrecognized feature: 'web-share'” z atrybutu `allow` iframe YouTube | konsola | brak (poza naszą kontrolą) | iframe YouTube | allowlist |
| N7 | N | O nas, pasek marquee | „Budujemy raj…”, „Luksusowe życie · Tropikalny raj” | treść | zgodnie z zasadami marki | słowniki | ✗ decyzja 11 |
| N8 | N | `/pl/poradnik` | publiczna instrukcja budowy stron z AI, bez linków w serwisie | adres bezpośredni | noindex albo poza domeną | `[lang]/poradnik` | ✗ decyzja 11 |

Scenariusze protokołu, które nie dotyczą tej strony (brak logowania, ról, danych użytkownika): „Heavy data”, „Second user (role)”, „Lifecycle position”, „Data seasoning”, „Destructive confidence” (jedyne akcje nieodwracalne to wysyłka formularzy, celowo nietestowana na żywo).

## Manifest interakcji (skrót, czas UTC 1.12.2026)

```
15:08  /pl 1440: zrzut, konsola (11 ostrzeżeń YouTube), sieć (413 żądań), selektor Calendly ✓
15:14:16  wyczyszczenie zgody, przeładowanie /pl → baner widoczny; 15:14:24 fbq=function, _fbp ustawione (K1)
15:17:47  klik „Odrzuć” → baner znika, consent=declined; 15:17:55 /pl/contact: fbq aktywne, PageView wysłany (K1)
15:19:46  Kontakt: wpisane „Test audytu”, e-mail „abc”, telefon „123”; 15:21:20 klik „Wyślij wiadomość” →
          walidacja natywna („Uwzględnij znak @”), 0 żądań do Web3Forms, zrzut
15:23:42  375 px /pl: logo na y=−79 px, brak nagłówka (W6); baner 651–861 px; wideo tour-all gra
15:25:22  po przewinięciu 500 px nagłówek widoczny; 15:26:12 „Open menu” → menu z 4 linkami,
          Calendly i przełącznikiem, body overflow hidden; zamknięte
15:27:53  /pl/guide → „Switch to EN” → /en/guide (h1 EN); 15:27:56 → DE → /de/guide
15:28:02  Oasis 1440: 53 wille z panelu (48–51 „od ฿6 200 000”, W9), 86 miniatur, linki OFERTA, model
15:31:48  klik miniatury → lightbox „1 / 6”, overflow hidden, przycisk Close; 15:31:49 Escape → zamknięty
15:45:01  dev /pl: fbq=undefined, nagłówek statyczny, YouTube nocookie+origin, 0 ostrzeżeń postMessage
15:45:40  klik „Akceptuj wszystkie” → fbq=function, 3 żądania FB; 15:45:46 /en/guide lang=en;
          /pl/nie-ma-takiej-strony → status 404, strona w stylu serwisu (zrzut)
15:47:06  kioskpolis.pl (link z /ubezpieczenia) otwiera się: kalkulator assistance
Zrzuty: 22 w panelu + 50 całych stron (1440) + 5 (375) + 8 przed/po kontraście.  Odczyty konsoli: 50 tras + 6 ręcznych.
```

## Wydajność (headless Chrome, zimna pamięć, bez throttlingu)

| Trasa | Szerokość | LCP | CLS | INP | Żądania | Transfer | Uwagi |
|---|---|---|---|---|---|---|---|
| `/pl` | 1440 | 1,06 s | 0 | 16 ms | – | 2,0 MB | czysty pomiar produkcji, bez innych pobrań |
| `/en` | 1440 | 2,1 s | 0 | 16 ms | 38 | 0,7 MB | w serii |
| `/pl` | 1440 | 15,3 s | 0 | 40 ms | 28 | 0,7 MB | w serii, po pobraniach wideo poprzedniej trasy (artefakt pomiaru) |
| `/pl` | 375 | 0,4 s | 0 | 16 ms | – | 10,2 MB | poster jako LCP; 10 MB to `tour-all.mp4` |
| `/pl/projects/harmony-life-oasis` | 1440 | 16–30 s | 0 | 24 ms | 81–123 | 9,6–10,7 MB | 9 MB zdjęć po przewinięciu całej strony (lazy), plan `harmony-oasis-plan.jpg` 512 kB |
| `/pl/projects/harmony-life-hill` | 1440 | 1,4 s | 0 | – | 68 | 9,1 MB | 5,4 MB zdjęć z budowy bez lazy (naprawione) |
| `/kampania_1` | 1440 | 4,2 s | 0 | – | 33 | 2,7 MB | wideo 77 MB pobierane strumieniowo |

Największe zasoby strony głównej: `hero/bg.webp` 117 kB, skrypty Meta 212 kB (teraz po zgodzie), fonty 86 kB, chunk JS 72 kB. LCP w serii zawyżały pobrania mp4 z poprzednich stron; w czystym pomiarze strona mieści się w budżecie 4 s. Prawdziwy koszt to wideo (decyzja 8).

## Kontrast (commit kontrastu)

Token `--color-gold` `#8F7140` → `#7C6136` (na lnie 3,95 → 5,03:1, na piasku 3,61 → 4,60:1). Klasy tekstu `text-ink/20–45` → `/65` (4,8–5,0:1), `text-ink/50–60` → `/75` (≈6,7:1), `text-gold/40–80` → `text-gold`; placeholdery pól bez zmian. Dodatkowo: pasek promocji na karcie Oasis `#E8771F` → `#B05A18` (biały tekst 2,96 → 4,83:1; jeśli wolisz jaśniejszy pomarańcz, alternatywą jest granatowy tekst na `#E8771F`, 5,7:1), napis „HARMONY LIFE” w planie osiedla, komórki tabeli przewodnika (`text-gold/90`). Zrzuty przed/po (Oasis, Przewodnik, O nas, góra strony przy 1440 px) w `docs/audyt/zrzuty/`; różnica jest subtelna, tekst pomocniczy jest o ton ciemniejszy. Węzły axe `color-contrast` po zmianie: strona główna 92 → 0, Oasis 209 → 0, Przewodnik 38 → 0, O nas 32 → 0.

## Plan dalszy

**Szybkie (zrobione tej nocy):** wszystko z tabeli commitów.

**Strukturalne (1–2 tygodnie):**
- Jedno źródło prawdy dla faktów o projektach (statusy, ceny, liczba willi, lista w formularzu, kampania, partnerzy) zasilane z panelu zamiast ręcznych liczb w pięciu miejscach; większość rozjazdów z tabeli to rozjazdy między stronami, nie błędy merytoryczne.
- Kompresja wideo (decyzja 8) i warianty rozdzielczości zdjęć galerii (`srcset`, max 1600 px, ≤ 300 kB).
- Karta faktów Harmony Life One (decyzja 7), polityka prywatności EN/DE (decyzja 9), adresy social (decyzja 4), nazwiska zespołu (decyzja 10).
- Słowniczek sześciu pojęć (leasehold, pooling, OTA, pakiet wyposażenia, opłata dzierżawna za okres budowy, panel ofertowy) podlinkowany przy pierwszym użyciu.

**Później:** 10 testów Playwright na kluczowe przepływy (konsola bez błędów na starcie, walidacja formularza, lightbox, przełącznik języka, 404, przekierowania PL-only, piksel po zgodzie, hreflang na każdej stronie) uruchamiane przed każdym wdrożeniem; axe w CI.

## Jak wdrożyć i jak cofnąć

```bash
git log --oneline origin/main..main
```

```bash
git push origin main && export PATH="$HOME/.local/node/bin:$PATH" && vercel --prod --yes
```

Cofnięcie pojedynczej poprawki przed wdrożeniem: `git revert <hash>` (hash z tabeli commitów).

## Samokrytyka (osobny agent)

Zgłoszone 32 · Zostawione 29 · Ogólne 2 (S13 nagłówki bezpieczeństwa, N6 „web-share”) · Duplikaty 1 (S2 naprawia ten sam commit co W1). Uwagi agenta uwzględnione: S6 (procenty zwrotu) i S12 (karta faktów HL One) podniesione do wagi W, bo dla inwestora ważą więcej niż kontrast; W2 (ikony social) i W8 (placeholdery) obniżone do S; W9 rozbite na W9a/b/c, bo każda sprawa ma innego właściciela decyzji. Przegląd treści (drugi agent, 47 stron): 25 ustaleń, z których 9 naprawiono tej nocy, 4 naprawia `48fd5e6`, reszta w „Decyzjach na rano”.

## Czy chciałbym to trzymać w rękach

Tak, i to po jednej nocy pracy bardziej niż wczoraj. Strona wygląda jak porządnie wydany folder inwestycyjny: spokojny len, jedna rodzina krojów, konsekwentne karty, zdjęcia zamiast obietnic. Jej słabości nie były widoczne gołym okiem. Siedziały w kanalizacji: w tym, że Google widział 44 kopie strony głównej, że baner pytał o zgodę, której nikt nie respektował, że cztery ikony w stopce prowadziły donikąd, a w czterech miejscach podawano trzy różne liczby projektów. To są rzeczy, które inwestor wyczuwa jako „coś tu nie gra”, zanim potrafi je nazwać. Po poprawkach zostaje jedno prawdziwe ryzyko, nad którym kod nie ma władzy: liczby. Dopóki ceny, statusy i procenty żyją równolegle w panelu, w słownikach, w modelu i w kampanii, strona będzie się rozjeżdżać przy każdej zmianie oferty. Jedno źródło prawdy to jedyna większa inwestycja, jaką bym tu polecił.

## Wdrożenie (2.12.2026, ok. 10:00)

Robert: „Tak, publikuj”. `git push origin main` (02e0e42 → f0d8941, 20 commitów) i `vercel --prod --yes`; deployment `harmony-life-pevnvryui-harmony-life-s-projects1.vercel.app`, alias www.harmonylife.co, status Ready. Żaden punkt nie został cofnięty.

Weryfikacja produkcji po wdrożeniu:

- nagłówki bezpieczeństwa obecne (nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, HSTS);
- `/pl/guide`: canonical i hreflang pl/en/de/x-default z adresem www, og:locale `pl_PL`, tytuł bez podwójnej marki;
- nieistniejący adres: status 404 i strona w stylu serwisu; `/en/poradnik` i `/de/membership` → 307 na `/pl/...`; `/{pl,en,de}/projects/solaya-residence` → 307 na `/{lang}/#projects`; SOLAYA nieobecna w widocznej treści strony głównej (tylko w payloadzie danych);
- CSS: `--color-gold: #7c6136`, bez `#8F7140`; `href="#"` w stopce: 0;
- sitemap: 27 adresów z hreflang, bez `/partners`;
- piksel Meta: przed zgodą brak `fbevents.js`, `fbq` i cookie `_fbp`; po „Accept All” wszystkie trzy obecne;
- `document.documentElement.lang` na `/en` po hydracji: `en` (SSR nadal `pl`, atrybut ustawia klient);
- konsola na `/en`: 0 błędów.
