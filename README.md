# Handmade Divine – sajt

Statički sajt za **@handmade_divine** (ručno rađene torbice od perlica), u [Astro](https://astro.build) 7.
Ovo je katalog sa poručivanjem: nema korpe ni online plaćanja, a svaki upit ide u Instagram poruke (i na Viber ili WhatsApp, ako se upišu brojevi).

## Pokretanje

Potreban je **Node.js 22.23.4 ili noviji**.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gotov sajt u dist/
npm run preview   # pregled build-a
```

## Stranice

| Adresa | Šta je |
| --- | --- |
| `/` | Početna: hero, kolekcija, „Napravi svoju“, prilike, o nama, blog, česta pitanja, kontakt |
| `/kolekcija/` | Svi modeli, sa filterima po prilici i boji (filter ostaje u linku, npr. `?prilika=matura`) |
| `/kolekcija/<model>/` | Stranica modela: galerija, opis, oblik, nošenje, prilike, „Pitaj za cenu“, slični modeli |
| `/napravi-svoju/` | Konfigurator: oblik, perle, nošenje, metal, postava → crtež uživo → gotova poruka za upit |
| `/torbice-za-maturu/`, `/torbice-za-svadbu/`, `/torbica-kao-poklon/` | Stranice po prilikama (SEO): modeli, saveti, FAQ |
| `/blog/` i `/blog/<članak>/` | Blog |
| `/privatnost/` | Privatnost i kolačići (Google Analytics) |
| `/rss.xml`, `/sitemap-index.xml`, `/robots.txt` | Za Google i čitače |

## Šta se gde menja

| Šta | Fajl |
| --- | --- |
| Instagram, e-mail, WhatsApp, Viber, rok izrade | `src/data/site.ts` |
| Modeli (ime, boja, opis, oblik, nošenje, prilike, fotke, dimenzije, video) | `src/data/torbice.ts` |
| Fotke modela | `src/assets/torbice/*.jpg` |
| Stranice po prilikama (tekst, saveti, FAQ) | `src/data/prilike.ts` |
| Boje perli i postave u konfiguratoru | `src/data/perle.ts` |
| Česta pitanja na početnoj | `src/data/faq.ts` |
| Utisci kupaca | `src/data/utisci.ts` |
| Članci bloga | `src/content/blog/*.md` |
| Domen (divinebags.rs) | `astro.config.mjs` (`site`) i `public/robots.txt` |
| Boje i fontovi | `src/styles/global.css` (`:root`) |

### Novi model

1. Ubaci fotke u `src/assets/torbice/` (uspravne, 4:5, oko 1080 px širine), npr. `azure.jpg` i `azure-2.jpg`.
2. U `src/data/torbice.ts` dodaj `import` za fotke i novi objekat u listu. Obavezna polja su `slug`, `name`, `colorName`, `swatch`, `bojaGrupa`, `oblik`, `nosenje`, `prilike`, `description`, `image` i `alt`. Opciona su `story`, `gallery`, `dimenzije`, `video` i `instagram`.
3. U `src/data/perle.ts`, u `modelUKonfigurator`, dodaj koja boja perli odgovara modelu (za dugme „Napravi u drugoj boji“).

Stranica modela, kartice, filteri i sitemap se prave sami.

**Video:** stavi `.mp4` u `public/video/` (npr. `public/video/azure.mp4`) i upiši `video: '/video/azure.mp4'` kod modela. Video se pojavljuje u galeriji.

### Novi članak na blogu

Napravi fajl `src/content/blog/<adresa-clanka>.md`. Ime fajla postaje adresa (`/blog/<adresa-clanka>/`). Zaglavlje:

```md
---
title: 'Naslov članka'
description: 'Opis za Google, do 170 znakova.'
date: 2027-01-10
rubrika: prilike        # prilike | stil | iza-kulisa | nega
cover: ../../assets/torbice/rosie.jpg
coverAlt: 'Opis naslovne fotke'
modeli: [rosie, ruby-kiss]   # kartice modela ispod teksta (opciono)
faq:                          # pitanja na dnu članka (opciono, idu i u Google)
  - q: 'Pitanje?'
    a: 'Odgovor.'
istaknut: false               # true = prikazuje se veliko na vrhu bloga
draft: false                  # true = ne objavljuje se
---

Tekst u Markdown-u. Linkuj modele (/kolekcija/rosie/) i prilike (/torbice-za-maturu/).
```

Sledeće teme po sezoni su u `docs/istrazivanje-i-plan.md`.

## Pre objave proveri

- [ ] **Fotke**: preuzete su sa Instagrama kao snimci ekrana, oko 1080 px. Originali sa telefona daće oštriju sliku: zameni fajl istog imena.
- [ ] **Oblik, nošenje i prilike modela**: procenjeni su sa fotografija (`torbice.ts`). Isto važi i za duže opise (`story`) i kategorije boja.
- [ ] **Dimenzije**: nigde nisu upisane. Kad se upišu (`dimenzije: '18 × 12 × 6 cm'`), pojaviće se na stranici modela.
- [ ] **Blog**: delovi označeni sa `<!-- PROVERI -->` (postupak izrade, nega, brza isporuka).
- [ ] **FAQ**: odgovori o dostavi i čuvanju su pretpostavke (`faq.ts`).
- [ ] **Konfigurator**: boje perli, postave, oblici i metali treba da odgovaraju onome što ona zaista radi (`perle.ts`).
- [ ] **Utisci**: lista je prazna, pa sajt vodi na highlight „Utisci“ na Instagramu.
- [ ] **Kontakt**: e-mail, WhatsApp i Viber su prazni (`site.ts`).

## Kako radi upit

Instagram ne dozvoljava da se poruka unapred popuni. Zato svako dugme za upit („Pitaj za cenu“, „Pošalji upit“ u konfiguratoru) otvara prozor sa gotovom porukom koju kupac može da izmeni. Klik na „Kopiraj i otvori Instagram“ kopira poruku i otvara razgovor (`ig.me/m/handmade_divine`), pa je kupac samo nalepi. Ako je upisan WhatsApp broj, poruka se tamo popuni sama. Za Viber se kopira, kao za Instagram.

## SEO

- Svaka stranica ima naslov, opis, canonical link i Open Graph sliku.
- Strukturirani podaci: Store (svuda), Product (modeli), BlogPosting (članci), FAQPage (početna, prilike, članci sa FAQ), BreadcrumbList i ItemList (kolekcija).
- `sitemap-index.xml` i `rss.xml` se prave pri svakom build-u.
- Posle objave: dodaj sajt u Google Search Console i pošalji sitemap.

## Analytics i kolačići

Google Analytics 4: nalog **Handmade Divine**, property **divinebags.rs**, Measurement ID `G-L726VJ5TC8` (u `src/data/site.ts`, polje `gaId`).

- GA se učitava na svakoj stranici, bez cookie bannera. Šalje se samo statistika: Google signali i oglasne funkcije su isključeni.
- Posetilac može da isključi merenje dugmetom na `/privatnost/`. Izbor se pamti u pregledaču (`localStorage`, ključ `hd-kolacici` = `ne`), a GA kolačići se brišu. Istim dugmetom isključi merenje i u svom pregledaču, da tvoje posete ne ulaze u statistiku.
- Logika je u `src/components/Analytics.astro`, a događaje šalješ preko `track()` iz `src/lib/track.ts`.
- Napomena: Zakon o elektronskim komunikacijama (čl. 160) traži pristanak za kolačiće koji nisu neophodni. Banner je zato bio prva verzija (`CookieBanner.astro`, sada se ne koristi). Ako ga vratiš, dodaj `<CookieBanner />` u `Layout.astro` i u `Analytics.astro` učitaj GA tek posle pristanka.

| Događaj | Kada | Parametri |
| --- | --- | --- |
| `upit_otvoren` | otvori se prozor za upit | `model`, `izvor` (`model`, `po_zelji`, `konfigurator`) |
| `generate_lead` | klik na Instagram, WhatsApp ili Viber u prozoru za upit (konverzija) | `method`, `model`, `izvor` |

U GA su kao dimenzije registrovani Model (`model`), Izvor upita (`izvor`) i Kanal upita (`method`). Search Console (`divinebags.rs`, Domain property, potvrđen TXT zapisom u Netlify DNS-u) povezan je sa GA.

## Objava (Netlify + divinebags.rs)

Domen `divinebags.rs` je registrovan na unlimited.rs, a njegovi nameserveri pokazuju na Netlify DNS
(`dns1–4.p01.nsone.net`). DNS zona `divinebags.rs` već postoji u Netlify timu **stefanthecode**.

Podešavanja build-a su u `netlify.toml`: komanda je `npm run build`, folder `dist`, a koristi se Node 24.

**Prvo povezivanje:**

1. U folderu projekta pokreni `npm install`, da se `package-lock.json` uskladi sa `package.json`.
2. Napravi git repo i pošalji ga na GitHub:
   ```bash
   git init
   git add .
   git commit -m "Handmade Divine sajt"
   git branch -M main
   git remote add origin https://github.com/<tvoj-nalog>/handmade-divine.git
   git push -u origin main
   ```
3. U Netlify-ju: **Add new project → Import an existing project → GitHub** i izaberi repo. Podešavanja se sama učitaju iz `netlify.toml`.
4. U projektu: **Domain management → Add a domain → `divinebags.rs`**. Pošto je zona već u Netlify DNS-u,
   Netlify sam doda zapise za `divinebags.rs` i `www.divinebags.rs` i izda HTTPS sertifikat.
   Ako sertifikat ne krene odmah, sačekaj da se promena nameservera raširi (obično sat-dva, najviše 48 h).
5. Posle objave: dodaj `https://divinebags.rs` u Google Search Console i pošalji `sitemap-index.xml`.

Svaki sledeći `git push` na `main` automatski objavljuje novu verziju.

## Struktura

```
src/
  pages/        index, kolekcija/, kolekcija/[slug], napravi-svoju, [prilika], blog/, rss.xml, 404
  components/   Header, Footer, Hero, Kolekcija, ModelCard, NapraviTeaser, PrilikeTeaser, BlogTeaser,
                ONama, Pitanja, PoZelji, Kontakt, TrustStrip, UpitDialog, Breadcrumbs, BeadArch, Icon
  content/blog/ članci (Markdown)
  data/         site, torbice, prilike, perle, faq, utisci, blog
  lib/          bag.ts (crtež torbice za konfigurator), seo.ts (JSON-LD)
  assets/       fotke torbica
  layouts/      Layout.astro (meta tagovi, OG, JSON-LD, fontovi, zaglavlje, futer)
  styles/       global.css
docs/           istraživanje i plan
public/         favicon.svg, robots.txt
```

Fontovi (Bodoni Moda i Jost) su uključeni preko `@fontsource`, bez Google Fonts poziva.
