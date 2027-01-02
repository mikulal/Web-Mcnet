# MCnet.cz – nový firemní web

Statický web firmy MCnet, s.r.o. (optické a datové sítě, Frýdek-Místek). Nasazení na Cloudflare Pages, doména www.mcnet.cz. Tento soubor je kompletní zadání: pozicování, obsah, design, SEO, technika. Při nejasnosti se drž tohoto souboru, ne vlastních představ o „moderním webu“.

## 1. Pozicování a cílovka

**Stav 1. 1. 2027 (Luboš):** web má být seriózní, vícestránkový a obsahem podobný původnímu návrhu. Nebude se často měnit. Z návrhu úvodu se líbily pruhy vláken, ty zůstávají.

**Komu web mluví (v tomto pořadí):** průmyslové firmy a areály (cíl je 60 % zakázek ze soukromého sektoru), školy a nemocnice, zhotovitelé staveb a elektromontážní firmy, úřady jako doplněk. Navenek jsme síťaři s elektroinstalací k síti, ne stavební firma.

**Co web NEdělá:** necílí na jednotlivce, drobný servis, jednorázové sváry, „překopnutý kabel“. To patří značce Fajbr. Na webu MCnet se Fajbr zmiňuje jen jednou větou na úvodu a v patičce (servisní značka pro drobné zakázky v optice: svařování, ukončení, měření OTDR, opravy, celá ČR) s odkazem na https://fajbr.cz, nikde jinde. Nikdy nepoužívej klíčová slova typu „svařování optiky Ostrava“, „oprava optického kabelu“, „ceník sváru“.

**Hlavní odlišení od konkurence:** nikdo v regionu nemá sekci „Pro zhotovitele“ ani doklady pro kvalifikaci do VZ ke stažení. Konkurence (SITEL, Global Elektronic, ceníkové weby) mluví k investorovi, operátorovi nebo koncovému zákazníkovi. My mluvíme k zhotoviteli.

## 2. Tón textů

- Věcný, technický, krátké věty. Jako technická zpráva, ne jako marketing.
- Konkrétní čísla místo přívlastků: „48 vl. SM G.652D, 2,3 km, předáno 06/2026“, ne „rozsáhlá optická trasa“.
- Test: zakryj logo a přečti text. Pokud by seděl na web konkurence, přepiš ho.
- Zakázané fráze: „komplexní řešení“, „profesionální přístup“, „spokojenost zákazníka“, „inovativní“, „špičkové technologie“, „jsme tu pro vás“, „na míru“, „partner pro vaše sítě“.
- Vykání, 1. osoba množného čísla („dodáváme“, „měříme“). Žádné vykřičníky.
- Bez datovaných „aktualit“ a bez blogu. Obsahové stránky jsou bez data, aby web nikdy nevypadal opuštěně.

## 3. Struktura webu a URL

Všechny URL malými písmeny, bez diakritiky, bez koncovky .html (Cloudflare Pages: soubor `sluzby/opticke-trasy.html` → URL `/sluzby/opticke-trasy`).

```
/                                   Úvod
/sluzby/                            Přehled služeb
/sluzby/opticke-trasy               Optické trasy a páteře
/sluzby/strukturovana-kabelaz       Strukturovaná kabeláž
/sluzby/mereni-a-dokumentace        Měření a dokumentace
/o-firme                            O firmě
/know-how/                          Přehled odborných textů
/pro-zadavatele/                    Přehled oborů
/reference/teplarna-detmarovice     Souhrn tří tras
/sluzby/projekce-slaboproudu        Projekce slaboproudu (studie, DPS)
/sluzby/aktivni-prvky               Aktivní prvky (HPE Aruba, Cisco, Dell, Ubiquiti, MikroTik)
/reference/                         Seznam referencí (tabulka)
/reference/<slug>                   Jedna reference (viz formát níže)
/pro-zhotovitele                    Jak probíhá subdodávka
/doklady                            Doklady ke stažení
/kontakt                            Kontakt
/pro-zadavatele/skoly               Datové sítě pro školy
/pro-zadavatele/zdravotnictvi       Kabeláž ve zdravotnictví (B2ca, požární úseky)
/pro-zadavatele/prumyslove-arealy   Areálové optické sítě
/pro-zadavatele/obce-a-urady        Obce, úřady, bezpečnostní složky
/know-how/vykaz-vymer-opticka-trasa Co má obsahovat výkaz výměr pro optickou trasu
/know-how/protokoly-a-predani       Měřicí protokoly a dokumentace skutečného provedení
/know-how/optika-ve-verejne-zakazce Optika jako subdodávka ve VZ – kvalifikace a předání
/know-how/kabely-b2ca               Kabely B2ca a požární bezpečnost datových rozvodů
```

Navigace (hlavička): Služby, Pro koho, Reference, Pro zhotovitele, O firmě, Kontakt, telefon. Patička navíc odborné texty a právní.

## 4. Obsah stránek

**Luboš 2. 1. 2027 (má přednost):** hlavní kontakt je info@mcnet.cz a firemní telefon 777 701 712, jména Luboše a Josefa jen na `/kontakt`. V hlavičce oficiální název „MCnet, s.r.o.“. Obory se jmenují „Pro koho“ a začínají situací zákazníka, ne normou. Každá reference má vlastní stránku a dá se otevřít. Přehled musí na první obrazovce ukázat všech pět skupin, části pod ním krátké. `/reference/`: nahoře velká ukázka se záložkami, u spodního okraje okna klikací šipka „Všechny zakázky“ na seznam pod ní (zmenšený seznam místo ukázky Luboš odmítl). Hyundai Glovis, Saft a MSEM: průběžné menší zakázky, metalické a optické trasy, společná reference `prumyslove-podniky-trasy`. Texty vážným tónem, ne familiárně. Telefon na Josefa zatím neuvádět. O firmě: od roku 1998, 28 let, vlastní metropolitní síť ve FM, optika a slaboproud, projekce, veřejné zakázky si sami soutěžíme, tým cca 5 lidí. Delší texty na počítači zarovnat do bloku, na telefonu vlevo.

**Audit 2. 1. 2027:** certifikace metaliky se měří podle ČSN EN 61935-1 (ČSN EN 50346 neplatí od 2/2021), útlum jednovidu ČSN EN IEC 61280-4-2, mnohovidu 61280-4-1. Píšeme „svary“, ne „sváry“. Neslibovat výsledek kontroly TDI ani jednu třídu kabelu pro všechny stavby (určuje ji PBŘ). Objednatel ZŠ Havířov-Šumbark je TRIMR s.r.o.

### Úvod `/`
Rozcestník: úvodní plocha se svazkem vláken a titulkem „Propojujeme haly, budovy a areály“ (vybral Luboš), služby, obory, pro zhotovitele, odborné texty a firma, ukázka zakázky s výběrem podle typu zákazníka (`ukazky()` v `src/build.mjs`), mapka, kontakt. Reference nesmí být hned nahoře (Luboš 1. 1. 2027). Každá část vede na vlastní stránku.

### Reference `/reference/<slug>` – formát jedné reference
Vzor: britské case studies (NM Cabling, Mr Cable), délka 120–180 slov.
- H1: název stavby (např. „Optická trasa Dětmarovice, SO 06“)
- Hlavička v mono tabulce: Objednatel · Zhotovitel (pokud subdodávka) · Sektor · Doba realizace · Rok · Rozsah (čísla)
- 3–4 odstavce prózy: zadání, omezení stavby (za provozu, památkově chráněný objekt, výškové práce, koordinace s dalšími profesemi), co jsme dodali, co bylo předáno (protokoly, DSP).
- 1–2 vlastní fotky s popiskem.
- Odkazy na 2 související reference.
- Title: „<Název stavby> – reference MCnet“, meta description 140–155 znaků s městem a rozsahem.

Reference k zpracování (data doplní Luboš, do té doby `[PLACEHOLDER]`, nikdy vymyšlená čísla). Zdroj pravdy je `data/reference.json`; podklady ve složce `iCloudDrive\Projekty\08-Mcnet` (krycí listy OTDR, nabídky, osvědčení, Realizované stavby.docx). Upřesněno Lubošem 8. 11. 2026:
- Teplárna TAS Dětmarovice – tři optické trasy (2026, investor ČEZ): kotelna SO06 – dočasný velín pro ČEZ ESL, s.r.o.; SO06 – SO09 pro DELAUDA, s.r.o.; SO04 – SO09 pro SYSTHERM, s.r.o.
- Páteřní rozvody MaR, Městská nemocnice Ostrava Fifejdy (přes VAE a.s., 2022–2024)
- Rekonstrukce síťové infrastruktury SUŠ Ostrava pro Moravskoslezský kraj (přes VAE Energo, 2025)
- IBC Ostrava – slaboproudé kabeláže, přímo pro Moravskoslezský kraj (ne optické propoje, ne přes TRIMR)
- Síťová infrastruktura Matiční gymnázium Ostrava – studie, DPS, aktivní prvky (2026)
- KŘP MSK Frýdek-Místek – DPS: Luboš ji nezná, neuvádět.
- Rekonstrukce rozvodů NN a SLP, OO PČR Frýdlant nad Ostravicí (2021, z Realizovaných staveb)
- Věznici Vinařice MCnet nerealizoval – neuvádět.
- Dodávka a zprovoznění aktivních prvků, Matiční gymnázium Ostrava (VZMR, 10/2026) – uvádět jen realizaci, ne studii
- DPS stavební připravenosti, ÚO Policie ČR Karviná, Havířská 1511 (KŘP MSK, 09/2024)
- Instalace 11 AP Wi‑Fi, CS-Cont Zlaté Hory (objednatel ICZ a.s., 2022)
- Upřesněno 1. 1. 2027: Dětmarovice jsou hlavní reference, všechny tři trasy na `/reference/teplarna-detmarovice`. Mosty (NM1 apod.) nikde neuvádět. Gymnázium má 8 přepínačů, ne 7. Přístupové body a přepínače jsou HPE Aruba, ostatní prvky jiné značky.
- Nepsat „žádný další subdodavatel“ ani „vše vlastními lidmi“.
- Hyundai Glovis Nošovice, Saft a MSEM: společná reference, menší zakázky bez čísel (Luboš 2. 1. 2027).
- Další dle seznamu od Luboše

### Pro zhotovitele `/pro-zhotovitele`
Rozvedené 4 kroky z úvodu + odstavec „Přebíráme optiku na už položených trasách“ (sváry, měření, předání pro elektrofirmy) + co potřebujeme k nacenění (výkaz výměr nebo PD, termín, místo, kontakt na stavbyvedoucího) + co dodáváme k předání (seznam dokladů). Jedno CTA: e-mail s výkazem.

### Doklady `/doklady`
**Stav 9. 11. 2026: zmrazeno** (Luboš). `doklady_zobrazit: false` v `data/firma.json` skryje stránku, menu, patičku i bloky `<!--if:doklady-->`; pojistka čeká v `doklady-archiv/`. Po zapnutí ji vrátit do `public/doklady/`.
Seznam PDF s datem platnosti: výpis z OR (odkaz na justice.cz, PDF obsahuje osobní údaje jednatele), pojištění odpovědnosti, seznam referencí pro kvalifikaci (§ 79 ZZVZ), firemní profil. Soubory ve složce `/public/doklady/`, názvy `mcnet-ticr-opravneni.pdf` atd. Dokud soubor neexistuje, položka je šedá s textem „připravujeme“, ne nefunkční odkaz.

### Pro zadavatele (4 stránky)
Každá 300–500 slov: specifika sektoru (normy, požární bezpečnost, provoz za chodu, bezpečnostní režim), co typicky obsahuje zakázka, 1–2 reference ze seznamu, CTA. Konkrétní normy: ČSN EN 50173-1, ČSN EN 50174-2, ČSN 73 0810, ČSN 73 0835 (zdravotnictví), vyhl. 131/2024 Sb. (DPS), třídy reakce na oheň dle ČSN EN 13501-6 (B2ca-s1,d1,a1).

### Know-how (4 stránky)
Odborné stránky bez data, 500–900 slov, strukturované H2/H3, bez marketingu. Píšou se z pohledu rozpočtáře nebo nákupčího, který má konkrétní problém. Na konci jedna věta s odkazem na službu.

## 5. Design (platí od 1. 1. 2027, nahrazuje `design/Main.dc.html`)

- Barvy: tmavě modrá `#0d2b45`, bílá, světle šedá `#f1f4f7`, text `#16222d`, vedlejší `#4a5764`. Žádná krémová ani cihlová.
- Písmo Instrument Sans 400 a 700, self-hosted v `public/fonts/`. Žádné strojopisné písmo.
- Hlavní prvek je svazek 12 tenkých vláken (2,5 px, konektor 20 × 8) v barvách značení (`src/build.mjs`). Luboš 1. 1. 2027: čáry tenčí a méně výrazné. Barvy patří jen kresbě vláken, ne textu, tlačítkům ani plochám.
- Úvod, služby a obory nese grafika, fotky jsou jen menší na stránkách konkrétních referencí (Luboš 1. 1. 2027: na reálné fotky moc nevěří, víc na něj působí grafika). Budovy a přístroje se kreslí jen obrysem jako na výkresu (Luboš 1. 1. 2027 vybral variantu B, plné ploché domy byly „extrémní AI vzhled“).
- Úvod: svazek vede z úvodní plochy dolů a každé z 12 vláken končí u jednoho řádku (5 služeb, 4 obory a stránky Pro zhotovitele, Odborné texty, O firmě). Kreslí ho `svazekUvod()` v `src/build.mjs`, výšky řádků musí souhlasit s `.blok` a `.vyvody` ve `style.css`. Při načtení se jednou vykreslí, respektuje omezený pohyb.
- Podstránka má v hlavičce jedno vlákno ve stejné barvě jako na úvodu. Služby, obory a stránka pro zhotovitele mají vpravo kresbu, do které vlákno vede (`"kresba"` v meta, kresby v `src/kresby.mjs`).
- Ukázka referencí (úvod i `/reference/`): celá modrá plocha, záložky podle zákazníka, obrys budovy s vláknem. Seznam modrých podtržených odkazů s krabičkou Luboš 1. 1. 2027 odmítl („jako z roku 2005“).
- Nedělat z obsahu stejné sloupce a karty. Přehledy jsou souvislý text nebo prostý seznam.
- Nepoužívat: čísla 01/02/03 u sekcí, šipky za odkazy, popisky verzálkami, řetězce „A · B · C“, stíny, gradienty, ikonky, countery, hvězdičky, chatbota.
- Telefon (Luboš 1. 1. 2027: „víc nahusto“): do 600 px hustší sazba, na úvodu jen názvy služeb a oborů bez popisků, dole pevná lišta Zavolat / Napsat (`.lista`, ne na `/kontakt`), dotykové plochy aspoň 44 px. Pravidla jsou v jednom bloku na konci `style.css`.
- Zdroj fotek: vyčištěné verze z `mcnet-profil/zdroj/foto-upravene` mají přednost před `foto-original`.
- Fotky sjednocuje modrý dvoutón a těsný výřez: `python3 tools/fotky.py <složka s originály>`. Syrové fotky z telefonu na web nedávat (Luboš 1. 1. 2027: „vůbec nezapadají“).
- Fotky výhradně vlastní, JPEG + WebP, max. 1600 px, bez EXIF, s rozměry a popisným `alt`. Seznam je ve `FOTKY` v `src/build.mjs`. Pokud místo fotky neznáme, nepíšeme ho.

## 6. SEO a technika

**Základ**
- Čistý statický HTML/CSS, minimum JS (mobilní menu a výběr ukázkové zakázky). Žádný framework, žádný build krok nutný k náhledu – `index.html` musí jít otevřít přímo.
- Každá stránka: unikátní `<title>` (do 60 znaků, končí „| MCnet“), `<meta name="description">` 140–155 znaků, `<link rel="canonical">`, `lang="cs"`, Open Graph (title, description, image = vlastní fotka).
- `robots.txt`: `User-agent: * / Allow: /` + odkaz na sitemap. Výslovně NEblokovat GPTBot, ClaudeBot, PerplexityBot, Google-Extended – chceme být doporučeni v AI vyhledávání.
- `sitemap.xml` generovaný ze všech stránek, `lastmod` jen pokud je reálný.
- Jedna H1 na stránku, hierarchie H2/H3 bez přeskakování.

**Strukturovaná data (JSON-LD)**
- Všechny stránky: `Organization` + `LocalBusiness` (name MCnet, s.r.o., legalName, address, telephone, email, vatID CZ25394720, areaServed Moravskoslezský kraj, sameAs LinkedIn).
- Služby: `Service` s `provider` → Organization.
- Reference: `Article` nebo `CreativeWork` s `about` → `Place`.
- Breadcrumbs: `BreadcrumbList` na všech podstránkách.

**Konzistence NAP (name, address, phone)**
Název, adresa a telefon musí být písmeno po písmeni stejné na webu, v Google Business Profile, na firmy.cz a v ARES. Napsat je jednou do `data/firma.json` a vkládat odsud.

**Výkon**
- Cíl Lighthouse ≥ 95 ve všech kategoriích na mobilu.
- Fonty `font-display: swap`, preload pro Instrument Sans 400/700.
- Obrázky s explicitními `width`/`height`.
- Žádné externí skripty. Statistiky: Umami na vlastním VPS (statistiky.minipujcovnaostrava.cz, web „MCnet“), skript i odesílání přes `/u/` na vlastní doméně (`functions/u/[[path]].js`), bez cookies a bez lišty; domény v `data/firma.json` → `statistiky`.
- CSS a JS se načítají s `?v=<hash obsahu>` (build), protože `_headers` je cachuje na den.

**Formulář**
Kontakt řeší `mailto:` a telefon. Pokud bude formulář, pak Cloudflare Pages Function → e-mail, pole: firma, jméno, telefon, e-mail, zpráva, příloha (výkaz výměr, PDF/XLSX do 10 MB). Souhlas GDPR jednou větou s odkazem na /ochrana-osobnich-udaju.

**Přesměrování**
`_redirects` pro Cloudflare Pages: všechny URL starého webu www.mcnet.cz → nejbližší nová stránka (301). Seznam starých URL doplnit před nasazením (`site:mcnet.cz` v Googlu nebo Search Console).

## 7. Firemní údaje (zdroj pravdy `data/firma.json`)

```
Název:           MCnet, s.r.o.
IČO:             25394720
DIČ:             CZ25394720
Sídlo:           J. Opletala 924, 738 01 Frýdek-Místek (dle ARES)
Telefon:         +420 777 701 712 (firemní, potvrdil Luboš 2. 1. 2027), Luboš +420 777 701 721
Datová schránka: t4wksyx (ze smluv MGO a IBC)
Zápis v OR:      Krajský soud v Ostravě, oddíl C, vložka 18136
Kontakty:        Ing. Luboš Mikula, Ph.D. – poptávky, příprava staveb (není jednatel, neuvádět „jednatel“); Josef Mikula – realizace staveb
E-maily:         lubos.mikula@mcnet.cz (poptávky a nacenění), josef.mikula@mcnet.cz, info@mcnet.cz (obecné dotazy), faktury@mcnet.cz, ucetni@mcnet.cz
Oprávnění:       Máme oprávnění TIČR, vydané na MCnet, s.r.o. (Luboš 1. 1. 2027, ruší údaj z 8. 11. 2026). Kopii na web nedávat.
Partnerství:     HPE (po dokončení registrace)
Působnost:       Moravskoslezský kraj, Olomoucký kraj, dle zakázky celá ČR
```

Placeholdery v hranatých závorkách nikdy nenahrazuj odhadem. Pokud chybí, nech je a vypiš je v závěrečném souhrnu.

## 8. Nasazení

- Repo: GitHub `mikulal/Web-Mcnet` (nová větev `redesign-2026`, po schválení merge do `main`).
- Cloudflare Pages: build command žádný, output directory `public/` (nebo kořen, podle struktury). Custom domain `www.mcnet.cz` + redirect `mcnet.cz` → `www`.
- Před přepnutím DNS: preview URL `*.pages.dev`, kontrola Lighthouse, kontrola všech odkazů (žádný 404), kontrola robots.txt a sitemap, validace JSON-LD (Rich Results Test).
- Po přepnutí: Google Search Console – ověřit doménu, odeslat sitemap, zkontrolovat přesměrování. Google Business Profile – sjednotit NAP a přidat odkaz na web.

## 9. Postup práce v Claude Code

1. Načíst `design/Main.dc.html` a převést homepage na `public/index.html` + `public/css/style.css`. Žádné nové designové prvky navíc.
2. Založit `data/firma.json`, `data/reference.json` (pole pro každou referenci dle formátu v bodu 4) a šablonový přístup: jednoduchý generátor (Node, bez závislostí, nebo ruční HTML – preferuj ruční HTML, pokud je stránek < 25).
3. Služby (4 stránky), Pro zhotovitele, Doklady, Kontakt.
4. Reference – nejdřív tabulka, pak detaily těch, k nimž jsou data.
5. Pro zadavatele (4), Know-how (4).
6. robots.txt, sitemap.xml, _redirects, JSON-LD, OG.
7. Lighthouse na mobilu, oprava.
8. Souhrn: seznam placeholderů, které čekají na doplnění.

Po každém kroku commit. Nic nevymýšlej: chybí-li fakt, placeholder a zápis do souhrnu.
