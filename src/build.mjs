// Generátor statického webu MCnet. Node 18+, bez závislostí.
// Použití: node src/build.mjs
// Vstup:  data/firma.json, data/reference.json, src/pages/**/*.html
// Výstup: public/**/*.html, public/sitemap.xml, PLACEHOLDERY.md
// Vygenerované HTML je součástí repa, Cloudflare Pages nic nesestavuje.

import { vlakno, arealBudovy, arealKonce, arealBody, kresba, maKresbu } from './kresby.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const SRC = path.join(ROOT, 'src', 'pages');

const firma = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/firma.json'), 'utf8'));
const refs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/reference.json'), 'utf8')).reference;
const SITE = firma.web.replace(/\/$/, '');

const warnings = [];
import crypto from 'node:crypto';
const ver = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(PUB, f))).digest('hex').slice(0, 8);
const VER_CSS = ver('css/style.css'), VER_JS = ver('js/menu.js');
const DOKLADY = firma.doklady_zobrazit !== false;
const warn = (msg) => warnings.push(msg);

// ---------- pomocné ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isPh = (s) => s == null || s === '' || /\[[^\]]*\]/.test(String(s));
const adresa = `${firma.sidlo.ulice}, ${firma.sidlo.psc} ${firma.sidlo.obec}`;
const telHref = () => 'tel:' + firma.telefon.replace(/[^\d+]/g, '');
const mailHref = (subject) => 'mailto:' + firma.email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
const refUrl = (r) => `/reference/${r.slug}`;
const refBySlug = Object.fromEntries(refs.map((r) => [r.slug, r]));

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : d.name.endsWith('.html') ? [p] : [];
  });
}
function urlOf(rel) {
  rel = rel.split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel.replace(/\.html$/, '');
}
const depthPrefix = (rel) => '../'.repeat(rel.split(/[\\/]/).length - 1);

// ---------- fotky (vlastní fotky ze zakázek, public/img/<název>.jpg + .webp) ----------
// Vznikají z originálů skriptem tools/fotky.py (výřez a modrý dvoutón).
const FOTKY = {
  'detmarovice-trasa-na-konstrukci': { w: 1300, h: 1526, alt: 'Kabelové žebříky s chráničkami na ocelové konstrukci, Teplárna Dětmarovice' },
  'detmarovice-zafukovaci-stroj': { w: 1300, h: 1438, alt: 'Stroj na zafukování optického kabelu, Teplárna Dětmarovice' },
  'detmarovice-buben-s-kabelem': { w: 1200, h: 1078, alt: 'Buben s optickým kabelem a zafukovací stroj, Teplárna Dětmarovice' },
  'ibc-ostrava-svazky-kabelu': { w: 1000, h: 1414, alt: 'Svazky datových kabelů v otevřeném rozvaděči, IBC Ostrava' },
  'ibc-ostrava-svitidla': { w: 1200, h: 1152, alt: 'Řada svítidel v podhledu, IBC Ostrava' },
  'opticka-vana-konektory': { w: 1100, h: 1566, alt: 'Otevřená optická vana s konektory a kazetou svarů' },
  'rozvadec-opticky-panel': { w: 1100, h: 1165, alt: 'Rozvaděč s optickým panelem a napájecí lištou' },
};

// ---------- dílčí bloky ----------
const svg = (n) => {
  const f = path.join(ROOT, 'src', 'svg', n + '.svg');
  if (!fs.existsSync(f)) { warn(`Chybí src/svg/${n}.svg`); return ''; }
  return fs.readFileSync(f, 'utf8').trim();
};
// Barvy vláken podle značení. Jen pro kresbu vláken, nikdy pro text a plochy.
const VLAKNA = ['#2f7fd6', '#ff8a1f', '#2fa84f', '#8a5a34', '#8b98a5', '#ffffff', '#e0322f', '#11161c', '#ffd21f', '#8a4fc0', '#ff8fb4', '#2cc5c9'];

// Každé vlákno svazku vede na úvodní stránce k jedné službě, oboru nebo další stránce
// a stejnou barvu má i hlavička té stránky. Pořadí shora dolů, v svazku zprava doleva.
const SLUZBY = [
  ['/sluzby/opticke-trasy', 'Optické trasy', 'Propojíme budovy v areálu: chráničky, zafouknutí kabelu, sváry a ukončení v rozvaděčích.', 'Jednovidová vlákna G.652D a G.657, mnohovidová OM3 až OM5, mikrotrubičky.'],
  ['/sluzby/strukturovana-kabelaz', 'Strukturovaná kabeláž', 'Datové rozvody v kancelářích, školách a provozech, včetně rozvaděčů a změření každé linky.', 'Cat6 a Cat6A podle ČSN EN 50173 a 50174, kabely ve třídě B2ca.'],
  ['/sluzby/aktivni-prvky', 'Aktivní prvky a Wi‑Fi', 'Přepínače, přístupové body a firewally nastavíme a předáme vašemu správci.', 'HPE Aruba, Cisco, Dell, Ubiquiti a MikroTik.'],
  ['/sluzby/mereni-a-dokumentace', 'Měření a dokumentace', 'Změříme i trasu, kterou stavěl někdo jiný, a doložíme ji protokolem.', 'OTDR na 1310 a 1550 nm, přímá metoda, certifikace metalických linek.'],
  ['/sluzby/projekce-slaboproudu', 'Projekce slaboproudu', 'Studie a dokumentace pro provádění stavby s výkazem výměr.', 'Datové rozvody, kontrola vstupu, kamery a Wi‑Fi podle vyhlášky 131/2024 Sb.'],
];
const OBORY = [
  ['/pro-zadavatele/prumyslove-arealy', 'Průmysl a sklady', 'Propojíme haly a napojíme stroje, pracujeme i o odstávkách.'],
  ['/pro-zadavatele/skoly', 'Školy', 'Wi‑Fi a kabeláž, hlavní část stihneme o prázdninách.'],
  ['/pro-zadavatele/zdravotnictvi', 'Nemocnice', 'Počítáme s požárními úseky a s provozem oddělení.'],
  ['/pro-zadavatele/obce-a-urady', 'Obce, úřady a policie', 'Zvládáme veřejné zakázky i režim střežených budov.'],
];
// Přehled „Pro koho“: situace zákazníka, co uděláme, zakázky
const PRO_KOHO = [
  ['/pro-zadavatele/prumyslove-arealy', 'prumyslove-arealy', 'Průmysl a sklady', 'Připojení nové haly, Wi‑Fi ve skladu nebo náhrada staré trasy mezi budovami, a to bez zastavení výroby.', 'Objekty propojíme optikou, v halách uděláme datové rozvody a Wi‑Fi a k rozvaděčům přivedeme napájení. Práci naplánujeme s údržbou do odstávek a mimo směny.', ['teplarna', 'prumyslove-podniky-trasy', 'therm-ostrava', 'cs-cont-zlate-hory-wifi']],
  ['/pro-zadavatele/skoly', 'skoly', 'Školy', 'Wi‑Fi s dostatečnou kapacitou pro celé třídy a nová kabeláž, kterou je potřeba stihnout o prázdninách.', 'Síť navrhneme po učebnách, natáhneme kabely, osadíme a nastavíme přístupové body. Správce sítě zaškolíme.', ['maticni-gymnazium-ostrava', 'sus-ostrava-sitova-infrastruktura', 'zs-havirov-sumbark']],
  ['/pro-zadavatele/zdravotnictvi', 'zdravotnictvi', 'Nemocnice', 'Montáž za provozu oddělení a doložená požární bezpečnost kabelů i prostupů.', 'Postupujeme po úsecích, které schválí provoz. Použijeme kabely v předepsané třídě reakce na oheň a prostupy předáme s fotodokumentací.', ['nemocnice-fifejdy-arealove-rozvody-mar']],
  ['/pro-zadavatele/obce-a-urady', 'obce-a-urady', 'Obce, úřady a policie', 'Veřejné zakázky s pevným rozpočtem, často v budovách s řízeným vstupem.', 'Připravíme projekt s výkazem výměr nebo se sami přihlásíme do soutěže. Stavbu vedeme od nabídky po dokumentaci skutečného provedení.', ['vez-nove-radnice-ostrava', 'ibc-ostrava-slaboproude-kabelaze', 'krp-msk-uo-karvina-dps', 'pcr-oo-frydlant-nad-ostravici']],
  ['/pro-zhotovitele', 'stavba', 'Stavební a elektromontážní firmy', 'Dodávka optické nebo slaboproudé části stavby podle vašeho výkazu výměr.', 'Oceníme vaše položky, napojíme se na harmonogram a předáme vám protokoly, které potřebujete k předání celé stavby.', ['detmarovice-so04-so09', 'sus-ostrava-sitova-infrastruktura']],
];
const DALSI = [
  ['/pro-zhotovitele', 'Pro zhotovitele', 'Máte v zakázce optiku? Naceníme ji položku po položce podle vašeho výkazu výměr.'],
  ['/know-how/', 'Odborné texty', 'Co patří do výkazu výměr, jak poznat neúplný měřicí protokol a co znamená třída B2ca.'],
  ['/o-firme', 'O firmě', 'Základny máme v Ostravě a ve Frýdku-Místku, sítě stavíme od roku 1998.'],
];
const BARVA = Object.fromEntries([...SLUZBY, ...OBORY, ...DALSI].map(([u], i) => [u, VLAKNA[11 - i]]));
const barvaStranky = (page) => BARVA[page.url] || VLAKNA[page.url.startsWith('/reference/') ? 1 : page.url.startsWith('/know-how/') ? 3 : 0];
const konektor = (c) => `<svg class="kon" aria-hidden="true" width="64" height="20" viewBox="0 0 64 20">${vlakno('M0 10H42', c, 2.5)}<rect x="40" y="6" width="20" height="8" rx="1" fill="${c}"${c === '#ffffff' ? ' stroke="#8ba1b5"' : ''}/></svg>`;
// Svazek na úvodu: z každé budovy areálu vede vlákno k jednomu řádku. Výšky řádků musí souhlasit s .blok a .vyvody ve style.css.
function svazekUvod() {
  const HERO = 640, radky = [
    ...SLUZBY.map((_, i) => HERO + 190 + i * 92), ...OBORY.map((_, i) => HERO + 830 + i * 72), ...DALSI.map((_, i) => HERO + 1258 + i * 72),
  ];
  const cx = 172, cy = HERO - 10, q = 14;
  const d = radky.map((y, n) => {
    const i = 11 - n, x = i * 8 + 3, r = cx - x, yy = y + 17, [bx, by] = arealKonce[i];
    return `${vlakno(`M${bx} ${by}V${cy - r - q}A${q} ${q} 0 0 1 ${bx - q} ${cy - r}H${cx}A${r} ${r} 0 0 0 ${x} ${cy}V${yy - q}A${q} ${q} 0 0 0 ${x + q} ${yy}H184`, VLAKNA[i], 2.5, ' class="vl" pathLength="1"')}<rect class="kn" x="182" y="${yy - 4}" width="20" height="8" rx="1" fill="${VLAKNA[i]}"${VLAKNA[i] === '#ffffff' ? ' stroke="#8ba1b5"' : ''}/>`;
  });
  return `<svg class="svazek" aria-hidden="true" width="210" height="2300" viewBox="0 0 210 2300">${arealBudovy}${d.join('')}${arealBody}</svg>`;
}
// Ukázka zakázky podle toho, kdo se ptá. Bez skriptu jsou všechny pod sebou, přepíná public/js/menu.js.
const UKAZKY = [
  ['Průmysl', 'Teplárna Dětmarovice', '/reference/teplarna-detmarovice', 'Tři optické trasy pro tři objednatele. Část práce šla z plošiny a z lešení ve výšce do 12 metrů.', ['850 metrů tras', '52 vláken, 104 svarů', 'hotovo v roce 2026'], 'prumyslove-arealy', '#ff5a52'],
  ['Školy', 'Matiční gymnázium Ostrava', '/reference/maticni-gymnazium-ostrava', 'Nová školní síť včetně nastavení, přihlašování přes eduroam a zaškolení správce.', ['50 přístupových bodů Wi‑Fi 6', '8 přepínačů HPE Aruba CX', 'hotovo v roce 2026'], 'skoly', '#ffd21f'],
  ['Nemocnice', 'Městská nemocnice Ostrava, Fifejdy', '/reference/nemocnice-fifejdy-arealove-rozvody-mar', 'Páteřní rozvody pro měření a regulaci v celém areálu, potom aktivní prvky a nastavení sítě.', ['13 předávacích stanic', 'trasy do 5 kilometrů', '2022 až 2024'], 'zdravotnictvi', '#2cc5c9'],
  ['Úřady', 'IBC Ostrava pro Moravskoslezský kraj', '/reference/ibc-ostrava-slaboproude-kabelaze', 'Nové kanceláře kraje. Data, silnoproud i osvětlení jsme dodali přímo objednateli.', ['120 datových portů', '6 600 metrů kabelu', 'leden a únor 2026'], 'obce-a-urady', '#ff8a1f'],
  ['Zhotovitelé', 'Střední umělecká škola Ostrava', '/reference/sus-ostrava-sitova-infrastruktura', 'Subdodávka pro VAE Energo ve dvou budovách, z větší části o letních prázdninách.', ['20 kilometrů kabelu Cat6A', 'kolem 20 přístupových bodů', 'červen až září 2025'], 'stavba', '#3ec766'],
];
function ukazky() {
  return `<div class="ukazky"><div class="volby" role="tablist" aria-label="Pro koho" hidden>${UKAZKY.map(([t, , , , , , c], i) => `<button type="button" role="tab" id="uk-t${i}" aria-controls="uk-${i}" aria-selected="${!i}" style="--v:${c}"${i ? ' tabindex="-1"' : ''}>${esc(t)}</button>`).join('')}</div>
      <div class="ukazky-obsah">${UKAZKY.map(([, n, u, p, f, k, c], i) => `<div class="ukazka" id="uk-${i}" role="tabpanel" aria-labelledby="uk-t${i}">${kresba(k, c)}<div class="ukazka-text"><h3>${esc(n)}</h3><p>${esc(p)}</p><ul>${f.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn" href="${u}">Jak to probíhalo</a></div></div>`).join('')}</div></div>`;
}
// Totéž na mobil: jen areál, vlákna odcházejí vlevo
function arealMobil() {
  return `<svg class="areal" aria-hidden="true" viewBox="630 104 700 456">${arealBudovy}${arealKonce.map(([x, y], i) => vlakno(`M${x} ${y}V${448 + i * 9}A14 14 0 0 1 ${x - 14} ${462 + i * 9}H0`, VLAKNA[i], 2.5)).join('')}${arealBody}</svg>`;
}
const radek = ([u, t, p], tag) => `<li>${konektor(BARVA[u])}<${tag}><a href="${u}">${esc(t)}</a></${tag}><p>${esc(p)}</p></li>`;

const parts = {
  vyvody(co) {
    const list = { sluzby: SLUZBY, obory: OBORY, dalsi: DALSI }[co];
    return `<ul class="vyvody vyvody-${co}">${list.map((x) => radek(x, 'h3')).join('')}</ul>`;
  },
  rozcestnik(co) {
    const list = { sluzby: SLUZBY, obory: OBORY }[co];
    return `<ul class="rozcestnik">${list.map(([u, t, p, q]) => `<li>${konektor(BARVA[u])}<div><h2><a href="${u}">${esc(t)}</a></h2><p>${esc(p)} ${esc(q)}</p></div></li>`).join('')}</ul>`;
  },
  // Schéma trasy: každý pruh je jedno vlákno, šířka odpovídá délce (300 m = plná šířka)
  trasa(t) {
    const h = t.vlaken * 5;
    const pruhy = Array.from({ length: t.vlaken }, (_, i) => `<rect y="${i * 5 + 1}" width="100" height="2" fill="${VLAKNA[i % 12]}"/>`).join('');
    return `<div class="trasa" style="width:${(t.m / 3).toFixed(1)}%"><div class="trasa-konce"><span>${esc(t.z)}</span><span>${esc(t.do)}</span></div><svg aria-hidden="true" viewBox="0 0 100 ${h}" height="${h}" preserveAspectRatio="none">${pruhy}</svg></div>
      <p class="trasa-udaj">${t.m} m, ${t.vlaken} ${t.vlaken < 5 ? 'vlákna' : 'vláken'}</p>`;
  },
  dodavka(list) {
    const c = [11, 10, 9, 8, 6, 5, 2];
    return `<ul class="dodavka">${list.map(([a, b], i) => `<li>${konektor(VLAKNA[c[i % 7]])}<div><strong>${esc(a)}</strong><span>${esc(b)}</span></div></li>`).join('')}</ul>`;
  },
  tel(cls = '') {
    return isPh(firma.telefon)
      ? `<span class="${cls}">${esc(firma.telefon)}</span>`
      : `<a class="${cls}" href="${telHref()}">${esc(firma.telefon)}</a>`;
  },
  email(subject = 'Výkaz výměr k nacenění') {
    return isPh(firma.email) ? `<span>${esc(firma.email)}</span>` : `<a href="${esc(mailHref(subject))}">${esc(firma.email)}</a>`;
  },
  emailBtn(cls = 'btn', subject = 'Výkaz výměr k nacenění') {
    return isPh(firma.email)
      ? `<span class="${cls} is-pending">${esc(firma.email)}</span>`
      : `<a class="${cls}" href="${esc(mailHref(subject))}">${esc(firma.email)}</a>`;
  },
  telBtn(cls = 'btn btn-ghost') {
    return isPh(firma.telefon)
      ? `<span class="${cls} is-pending">${esc(firma.telefon)}</span>`
      : `<a class="${cls}" href="${telHref()}">${esc(firma.telefon)}</a>`;
  },
  refTable() {
    // Skupiny podle zákazníka, celý seznam se má vejít na první obrazovku
    const skup = [
      ['Průmysl', 0, ['energetika', 'průmysl']], ['Úřady a policie', 3, ['veřejná správa', 'veřejné budovy', 'bezpečnostní složky']],
      ['Školy', 1, ['školství']], ['Nemocnice', 2, ['zdravotnictví']],
    ];
    const zbytek = refs.filter((r) => !skup.some(([, , k]) => k.includes(r.sektor)));
    if (zbytek.length) warn(`Reference bez skupiny v seznamu: ${zbytek.map((r) => r.slug).join(', ')}`);
    return `<div class="seznam">${skup.map(([t, o, k]) => {
      const slugy = refs.filter((r) => k.includes(r.sektor) && !r.slug.startsWith('detmarovice-')).map((r) => r.slug);
      return `<section><h2>${konektor(BARVA[OBORY[o][0]])}${t}</h2>${parts.vypis(o ? slugy : ['teplarna', ...slugy])}</section>`;
    }).join('')}</div>`;
  },
  // Zakázky s rozsahem, každá se dá otevřít
  vypis(slugs, tag = 'h3') {
    return `<ul class="zakazky">${slugs.map((s) => {
      const r = s === 'teplarna' ? { nazev: 'Teplárna Dětmarovice, tři optické trasy', slug: 'teplarna-detmarovice', rozsah: '850 m, 52 vláken, 104 svarů', rok: '2026', detail: true } : refBySlug[s];
      if (!r) { warn(`Neznámá reference: ${s}`); return ''; }
      return `<li><${tag}>${r.detail ? `<a href="${refUrl(r)}">${esc(r.kratky_nazev || r.nazev)}</a>` : esc(r.nazev)}</${tag}><p>${esc(r.rozsah)}</p><span>${esc(r.rok)}</span></li>`;
    }).join('')}</ul>`;
  },
  // Rozcestník v hlavičce: pět kreseb na jednom vláknu, každá vede k části níž
  proKohoVyber() {
    return `<nav class="vyber" aria-label="Pro koho pracujeme"><ul>${PRO_KOHO.map(([u, k, t]) => `<li><a href="#${k}">${kresba(k, VLAKNA[0])}<span>${esc(t)}</span></a></li>`).join('')}</ul></nav>`;
  },
  proKoho() {
    return PRO_KOHO.map(([u, k, t, potiz, reseni, zak]) => `<section class="obor" id="${k}"><div class="wrap">
      <div class="obor-text"><h2><a href="${u}">${esc(t)}</a></h2><p class="potiz">${esc(potiz)}</p><p>${esc(reseni)}</p><p><a href="${u}">${u === '/pro-zhotovitele' ? 'Jak probíhá subdodávka' : `Podrobně: ${esc(t[0].toLowerCase() + t.slice(1))}`}</a></p></div>
      ${parts.vypis(zak)}
    </div></section>`).join('\n');
  },
  refList(slugs) {
    const items = slugs.map((s) => {
      const r = refBySlug[s];
      if (!r) { warn(`Neznámá reference: ${s}`); return ''; }
      const meta = [r.tabulka_objednatel, r.rok].filter(Boolean).map(esc).join(', ');
      const name = r.detail ? `<a href="${refUrl(r)}">${esc(r.nazev)}</a>` : `<span>${esc(r.nazev)}</span>`;
      return `<li>${name}<small>${meta}</small></li>`;
    });
    return `<ul class="links">${items.join('')}</ul>`;
  },
  refsForService(service) {
    return parts.refList(refs.filter((r) => r.sluzby.includes(service)).map((r) => r.slug));
  },
  doklady() {
    const items = firma.doklady.map((d, i) => {
      if (d.odkaz) return `<a class="doc" href="${esc(d.odkaz)}" rel="noopener"><span>${esc(d.nazev)}</span><span class="meta">${esc(d.platnost)}</span></a>`;
      const exists = fs.existsSync(path.join(PUB, 'doklady', d.soubor));
      return exists
        ? `<a class="doc" href="/doklady/${d.soubor}"><span>${esc(d.nazev)}</span><span class="meta">PDF, ${esc(d.platnost)}</span></a>`
        : `<div class="doc is-pending"><span>${esc(d.nazev)}</span><span class="meta">připravujeme</span></div>`;
    });
    return `<div class="docs">${items.join('\n')}</div>`;
  },
  img(name, cls = '', eager = false, popisek = '') {
    const f = FOTKY[name];
    if (!f) { warn(`Neznámá fotka: ${name}`); return ''; }
    if (!fs.existsSync(path.join(PUB, 'img', name + '.jpg'))) warn(`Chybí soubor public/img/${name}.jpg`);
    return `<figure class="ph ${cls}"><picture><source srcset="/img/${name}.webp" type="image/webp"><img src="/img/${name}.jpg" width="${f.w}" height="${f.h}" alt="${esc(f.alt)}"${eager ? '' : ' loading="lazy"'} decoding="async"></picture>${popisek ? `<figcaption>${esc(popisek)}</figcaption>` : ''}</figure>`;
  },
  photo(label, cls = '') {
    return `<div class="photo ${cls}" role="img" aria-label="Místo pro fotografii: ${esc(label)}">[Foto: ${esc(label)}]</div>`;
  },
};

// Tokeny v obsahu: {{firma.klic}}, {{adresa}}, {{tel}}, {{email}}, {{email_btn}}, {{tel_btn}},
// {{ref_table:home|all}}, {{ref_list:slug,slug}}, {{ref_sluzba:sluzba}}, {{doklady}}, {{foto:popisek|trida}}, {{img:nazev|trida|eager|popisek}}, {{svg:nazev|trida}}, {{kresba:nazev}}, {{trasa:slug}}, {{dodavka:slug}}
function render(tpl) {
  tpl = tpl.replace(/<!--if:doklady-->([\s\S]*?)<!--\/if:doklady-->/g, (m, inner) => (DOKLADY ? inner : ''));
  return tpl.replace(/\{\{([a-z_]+)(?:[.:]([^}]*))?\}\}/g, (m, name, arg) => {
    switch (name) {
      case 'firma': {
        const v = arg.split('.').reduce((o, k) => (o == null ? o : o[k]), firma);
        if (v == null) { warn(`Chybí firma.${arg}`); return m; }
        return esc(v);
      }
      case 'adresa': return esc(adresa);
      case 'tel': return parts.tel(arg || '');
      case 'email': return parts.email();
      case 'email_btn': return parts.emailBtn(arg || 'btn');
      case 'tel_btn': return parts.telBtn();
      case 'ref_table': return parts.refTable(arg);
      case 'ref_list': return parts.refList(arg.split(',').map((s) => s.trim()));
      case 'ref_sluzba': return parts.refsForService(arg);
      case 'doklady': return parts.doklady();
      case 'emaily': return firma.emaily.map((e) => `<div><dt>${esc(e.ucel)}</dt><dd><a href="mailto:${esc(e.adresa)}">${esc(e.adresa)}</a></dd></div>`).join('\n            ');
      case 'osoby': return firma.kontakty.map((k) => `<div class="clovek"><h3>${esc(k.jmeno)}</h3><p>${esc(k.role[0].toUpperCase() + k.role.slice(1))}</p>${k.telefon ? `<a href="tel:${k.telefon.replace(/[^\d+]/g, '')}">${esc(k.telefon)}</a>` : ''}<a href="mailto:${esc(k.email)}">${esc(k.email)}</a></div>`).join('');
case 'svg': { const [n, cls] = arg.split('|'); return `<figure class="diagram ${cls || ''}">${svg(n)}</figure>`; }
      case 'kresba': return svg(arg);
      case 'areal': return arealMobil();
      case 'ukazky': return ukazky();
      case 'svazek': return svazekUvod();
      case 'vyvody': return parts.vyvody(arg);
      case 'vypis': return parts.vypis(arg.split(','));
      case 'pro_koho': return parts.proKoho();
      case 'rozcestnik': return parts.rozcestnik(arg);
      case 'trasa': { const r = refBySlug[arg]; if (!r?.trasa) { warn(`Chybí trasa: ${arg}`); return ''; } return parts.trasa(r.trasa); }
      case 'dodavka': return parts.dodavka(refBySlug[arg].dodavka);
      case 'img': { const [n, cls, e, pop] = arg.split('|'); return parts.img(n, cls || '', e === 'eager', pop || ''); }
      case 'foto': { const [label, cls] = arg.split('|'); return parts.photo(label, cls || ''); }
      default: warn(`Neznámý token ${m}`); return m;
    }
  });
}

// ---------- JSON-LD ----------
function orgNode() {
  const o = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE}/#firma`,
    name: firma.nazev,
    legalName: firma.nazev,
    url: `${SITE}/`,
    vatID: firma.dic,
    identifier: { '@type': 'PropertyValue', propertyID: 'IČO', value: firma.ico },
    address: {
      '@type': 'PostalAddress',
      streetAddress: firma.sidlo.ulice,
      postalCode: firma.sidlo.psc,
      addressLocality: firma.sidlo.obec,
      addressCountry: firma.sidlo.stat,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Moravskoslezský kraj' },
      { '@type': 'AdministrativeArea', name: 'Olomoucký kraj' },
    ],
    knowsAbout: ['optické sítě', 'strukturovaná kabeláž', 'OTDR měření', 'projekce slaboproudu', 'DPS'],
  };
  if (firma.zalozeno) o.foundingDate = firma.zalozeno;
  if (!isPh(firma.telefon)) o.telephone = firma.telefon;
  if (!isPh(firma.email)) o.email = firma.email;
  if (!isPh(firma.linkedin)) o.sameAs = [firma.linkedin];
  if (firma.og_image) o.image = `${SITE}${firma.og_image}`;
  return o;
}
function crumbNode(page) {
  const items = [['Úvod', '/'], ...(page.meta.crumbs || []), [page.meta.crumb || page.meta.h1, page.url]];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })),
  };
}
function jsonLd(page) {
  const graph = [orgNode()];
  if (page.url !== '/') graph.push(crumbNode(page));
  if (page.meta.service) {
    graph.push({
      '@type': 'Service',
      name: page.meta.service.name,
      serviceType: page.meta.service.type,
      description: page.meta.description,
      url: SITE + page.url,
      provider: { '@id': `${SITE}/#firma` },
      areaServed: [{ '@type': 'AdministrativeArea', name: 'Moravskoslezský kraj' }, { '@type': 'AdministrativeArea', name: 'Olomoucký kraj' }],
    });
  }
  if (page.meta.reference) {
    const r = page.meta.reference;
    graph.push({
      '@type': 'CreativeWork',
      name: r.nazev,
      headline: r.nazev,
      url: SITE + page.url,
      description: page.meta.description,
      author: { '@id': `${SITE}/#firma` },
      about: { '@type': 'Place', name: r.nazev, address: { '@type': 'PostalAddress', addressLocality: r.mesto, addressCountry: 'CZ' } },
      inLanguage: 'cs',
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// ---------- šablona stránky ----------
const NAV = [
  ['Služby', '/sluzby/'],
  ['Pro koho', '/pro-zadavatele/'],
  ['Reference', '/reference/'],
  ['Pro zhotovitele', '/pro-zhotovitele'],
  ['O firmě', '/o-firme'],
  ...(DOKLADY ? [['Doklady', '/doklady']] : []),
  ['Kontakt', '/kontakt'],
];
const FOOT = [
  ['Služby', [
    ['Optické trasy a páteře', '/sluzby/opticke-trasy'],
    ['Strukturovaná kabeláž', '/sluzby/strukturovana-kabelaz'],
    ['Měření a dokumentace', '/sluzby/mereni-a-dokumentace'],
    ['Projekce slaboproudu', '/sluzby/projekce-slaboproudu'],
    ['Aktivní prvky', '/sluzby/aktivni-prvky'],
  ]],
  ['Pro koho', [
    ['Průmysl a sklady', '/pro-zadavatele/prumyslove-arealy'],
    ['Školy', '/pro-zadavatele/skoly'],
    ['Nemocnice', '/pro-zadavatele/zdravotnictvi'],
    ['Obce, úřady a policie', '/pro-zadavatele/obce-a-urady'],
  ]],
  ['Odborné texty', [
    ['Výkaz výměr pro optickou trasu', '/know-how/vykaz-vymer-opticka-trasa'],
    ['Protokoly a předání', '/know-how/protokoly-a-predani'],
    ['Optika ve veřejné zakázce', '/know-how/optika-ve-verejne-zakazce'],
    ['Kabely B2ca', '/know-how/kabely-b2ca'],
  ]],
  ['Firma', [
    ['O firmě', '/o-firme'],
    ['Reference', '/reference/'],
    ['Pro zhotovitele', '/pro-zhotovitele'],
    ...(DOKLADY ? [['Doklady', '/doklady']] : []),
    ['Kontakt', '/kontakt'],
    ['Ochrana osobních údajů', '/ochrana-osobnich-udaju'],
  ]],
];

function isCurrent(navUrl, pageUrl) {
  return navUrl.endsWith('/') && navUrl !== '/' ? pageUrl.startsWith(navUrl) : pageUrl === navUrl;
}

function paticka(kontakt) {
  return `<footer class="site-foot">
  <div class="wrap">${kontakt ? `
    <section class="poptavka" id="kontakt" aria-labelledby="kontakt-h">
      <div>
        <h2 id="kontakt-h">Pošlete nám, co potřebujete propojit</h2>
        <p>Stačí pár vět a místo stavby. Odpovíme do 2 pracovních dnů. Když přiložíte výkaz výměr, máte nabídku do ${esc(firma.naceneni_pracovnich_dnu)} pracovních dnů.</p>
      </div>
      <address>
        ${esc(firma.nazev)}<br>
        ${parts.tel('velky')}<br>
        ${parts.email('Poptávka')}
      </address>
    </section>` : ''}
    <div class="foot-dole">
      <p class="foot-firma"><span class="f1"><strong>${esc(firma.nazev)}</strong><br>${esc(firma.sidlo.ulice)}<br>${esc(firma.sidlo.psc)} ${esc(firma.sidlo.obec)}</span><span>IČO ${esc(firma.ico)}<br>DIČ ${esc(firma.dic)}</span></p>
      <nav class="foot-nav" aria-label="Patička">
        ${FOOT.map(([h, links]) => `<p><b>${esc(h)}</b> ${links.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join(' ')}</p>`).join('\n        ')}
        <p class="foot-note">Jednotlivé sváry, měření a opravy do jednoho dne dělá naše značka <a href="https://fajbr.cz">Fajbr</a>.</p>
      </nav>
    </div>
  </div>
</footer>`;
}

// Pevná mezera za jednopísmennou předložkou a mezi číslem a jednotkou, jen v textu (ne v atributech a skriptech)
function nbsp(html) {
  return html.split(/(<script[\s\S]*?<\/script>|<title>[\s\S]*?<\/title>|<[^>]+>)/).map((x) => (x.startsWith('<') ? x
    : x.replace(/(?<![\p{L}\d&])([aikosuvz]) (?=\S)/giu, '$1\u00a0').replace(/ČSN (EN )?(?=\d)/g, (z) => z.replace(/ /g, '\u00a0')).replace(/(?<=\d) (?=\d{3}\b|(?:m|km|Kč|vl[áa]k|svar|metr|kilom|pracovn|port|nm|\d{3,5}|přístup|předáv|dvojit|zásuv)(?!\p{Ll}*=))/gu, '\u00a0'))).join('');
}

function layout(page) {
  const m = page.meta;
  const P = page.absAssets ? '/' : depthPrefix(page.rel);
  const canonical = SITE + page.url;
  const nav = NAV.map(([t, u]) => `<a href="${u}"${isCurrent(u, page.url) ? ' aria-current="page"' : ''}>${t}</a>`).join('\n        ');
  const crumbs = page.url === '/' || m.noCrumbs ? '' : `<nav aria-label="Drobečková navigace"><ol class="crumbs">${
    [['Úvod', '/'], ...(m.crumbs || [])].map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')
  }<li aria-current="page">${esc(m.crumb || m.h1)}</li></ol></nav>`;

  const barva = barvaStranky(page);
  const head = m.h1 ? `<section class="page-head${maKresbu(m.kresba) ? ' s-kresbou' : m.vyber ? ' s-vyberem' : m.nizka ? ' s-vyberem nizka' : ''}">
    ${maKresbu(m.kresba) ? kresba(m.kresba, barva) : ''}
    <div class="wrap">
      ${crumbs}
      <h1>${esc(m.h1)}</h1>
      ${m.lead ? `<p class="lead">${m.lead}</p>` : ''}
      ${m.vyber ? parts.proKohoVyber() : maKresbu(m.kresba) || m.nizka ? '' : `<svg class="vlakno" aria-hidden="true" width="104" height="24" viewBox="0 0 104 24">${vlakno('M-3000 12H84', barva, 3)}<rect x="82" y="7" width="22" height="10" rx="1" fill="${barva}"/></svg>`}
    </div>
  </section>` : '';

  let body = render(page.body);
  if (m.layout === 'doc') {
    const [main, aside = ''] = body.split('<!--aside-->');
    body = `<section class="sec">
    <div class="wrap">
      <div class="clanek">
        <div class="prose">
${main.trim()}
        </div>
        <aside class="aside">
${aside.trim()}
        </aside>
      </div>
    </div>
  </section>`;
  }

  const og = [
    ['og:type', m.ogType || 'website'], ['og:site_name', firma.znacka], ['og:locale', 'cs_CZ'],
    ['og:title', m.ogTitle || m.title.replace(/\s*\|\s*MCnet$/, '')], ['og:description', m.description], ['og:url', canonical],
  ];
  if (m.ogImage || firma.og_image) og.push(['og:image', SITE + (m.ogImage || firma.og_image)]);

  return nbsp(`<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
<link rel="canonical" href="${canonical}">
${m.noindex ? '<meta name="robots" content="noindex">\n' : ''}${og.map(([k, v]) => `<meta property="${k}" content="${esc(v)}">`).join('\n')}
<meta name="theme-color" content="#0d2b45">
<link rel="preload" href="${P}fonts/instrument-sans-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${P}fonts/instrument-sans-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${P}css/style.css?v=${VER_CSS}">
<link rel="icon" href="${P}favicon.svg" type="image/svg+xml">
<script>document.documentElement.className='js'</script>
<script type="application/ld+json">${jsonLd(page)}</script>
</head>
<body>
<a class="skip" href="#obsah">Přejít k obsahu</a>
<header class="site-head">
  <div class="wrap site-bar">
    <a class="logo" href="/"${page.url === '/' ? ' aria-current="page"' : ''}>MCnet<span>, s.r.o.</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Hlavní navigace">
        ${nav}
        ${parts.tel('tel')}
    </nav>
  </div>
</header>
<main id="obsah">
  ${head}
  ${body}
</main>
${paticka(m.contact !== false)}${page.url === '/kontakt' ? '' : `
<div class="lista"><a href="${telHref()}">Zavolat</a><a href="${esc(mailHref('Poptávka'))}">Napsat</a></div>`}
<script src="${P}js/menu.js?v=${VER_JS}" defer></script>${firma.statistiky ? `
<script defer src="/u/script.js" data-website-id="${firma.statistiky.umami_id}" data-host-url="/u" data-domains="${firma.statistiky.domeny}"></script>` : ''}
</body>
</html>
`);
}

// ---------- načtení stránek ----------
function parseSource(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const mm = raw.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
  if (!mm) throw new Error(`Chybí <!--meta --> v ${file}`);
  return { meta: JSON.parse(mm[1]), body: raw.slice(mm[0].length) };
}

const pages = walk(SRC).filter((file) => DOKLADY || path.basename(file) !== 'doklady.html').map((file) => {
  const rel = path.relative(SRC, file);
  const { meta, body } = parseSource(file);
  return { rel, url: urlOf(rel), meta, body, absAssets: rel === '404.html' };
});

// Detailní stránky referencí
const KRESBA_SEKTORU = { energetika: 'prumyslove-arealy', 'průmysl': 'prumyslove-arealy', 'školství': 'skoly', 'zdravotnictví': 'zdravotnictvi', 'veřejná správa': 'obce-a-urady', 'veřejné budovy': 'obce-a-urady', 'bezpečnostní složky': 'obce-a-urady' };
const refTpl = parseSource(path.join(ROOT, 'src', 'templates', 'reference.html'));
for (const r of refs.filter((x) => x.detail)) {
  const title = `${r.kratky_nazev || r.nazev} – reference MCnet`;
  const kv = [
    ['Objednatel', r.objednatel], ...(r.zhotovitel ? [['Zhotovitel', r.zhotovitel]] : []),
    ['Obor', r.sektor], ['Doba realizace', r.doba_realizace],
    ...(r.dodavka ? [] : [['Rozsah', r.rozsah_detail]]),
  ].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${[].concat(v).map(esc).join('<br>')}</dd></div>`).join('');
  const odst = ['zadani', 'omezeni', 'dodali', 'predano'].map((k) => r.odstavce[k]).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('\n');
  const fotky = r.fotky.length > 1
    ? r.fotky.slice(1).map((f) => `<figure><picture><source srcset="/img/${esc(f.soubor)}.webp" type="image/webp"><img src="/img/${esc(f.soubor)}.jpg" width="${f.sirka}" height="${f.vyska}" alt="${esc(f.alt)}" loading="lazy"></picture><figcaption>${esc(f.popisek)}</figcaption></figure>`).join('')
    : '';
  const body = refTpl.body
    .replace('%KV%', kv).replace('%ODSTAVCE%', odst)
    .replace('%SCHEMA%', r.trasa ? `<div class="schema">${parts.trasa(r.trasa)}</div>` : r.dodavka ? `<div class="schema">${parts.dodavka(r.dodavka)}</div>` : '')
    .replace('%FOTKY%', fotky ? `<div class="fotky">${fotky}</div>` : '').replace('%SOUVISEJICI%', `{{ref_list:${r.souvisejici.join(',')}}}`);
  pages.push({
    rel: path.join('reference', `${r.slug}.html`), url: refUrl(r), body, absAssets: false,
    meta: { ...refTpl.meta, title: title.length <= 60 ? title : `${r.nazev} | MCnet`, ogTitle: title, h1: r.nazev,
      description: r.description, crumbs: [['Reference', '/reference/']], crumb: r.kratky_nazev, kresba: KRESBA_SEKTORU[r.sektor], foto: r.fotky[0]?.soubor, reference: r, ogType: 'article',
      ogImage: r.fotky[0] ? `/img/${r.fotky[0].soubor}.jpg` : null },
  });
}

// ---------- kontroly ----------
const known = new Set(pages.map((p) => p.url));
const titles = new Map(), descs = new Map();
const out = [];
for (const page of pages) {
  const m = page.meta;
  const html = layout(page);
  if (page.rel !== '404.html') {
    if (m.title.length > 60) warn(`${page.url}: title má ${m.title.length} znaků (max 60)`);
    if (!/\| MCnet(, s\.r\.o\.)?$/.test(m.title) && !m.reference) warn(`${page.url}: title nekončí „| MCnet“`);
    const dl = (m.description || '').length;
    if (dl < 140 || dl > 155) warn(`${page.url}: description má ${dl} znaků (140–155)`);
    if (titles.has(m.title)) warn(`${page.url}: duplicitní title s ${titles.get(m.title)}`);
    if (descs.has(m.description)) warn(`${page.url}: duplicitní description s ${descs.get(m.description)}`);
    titles.set(m.title, page.url); descs.set(m.description, page.url);
  }
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) warn(`${page.url}: ${h1}× <h1>`);
  let last = 1;
  for (const [, lv] of html.matchAll(/<h([1-6])[\s>]/g)) {
    if (+lv > last + 1) warn(`${page.url}: přeskočená úroveň nadpisu h${last} → h${lv}`);
    last = +lv;
  }
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const u = href;
    if (known.has(u)) continue;
    const f = path.join(PUB, decodeURIComponent(u));
    if (fs.existsSync(f) && fs.statSync(f).isFile()) continue;
    warn(`${page.url}: odkaz na neexistující ${u}`);
  }
  out.push([page, html]);
}

// ---------- zápis ----------
for (const [page, html] of out) {
  const dest = path.join(PUB, page.rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

// odstranit detailní stránky referencí, které už nemají detail: true
const refDir = path.join(PUB, 'reference');
for (const f of fs.existsSync(refDir) ? fs.readdirSync(refDir) : []) {
  if (f !== 'index.html' && f.endsWith('.html') && !known.has(`/reference/${f.replace(/\.html$/, '')}`)) fs.unlinkSync(path.join(refDir, f));
}

const sitemapPages = out.filter(([p]) => p.rel !== '404.html' && !p.meta.noindex).map(([p]) => p.url).sort((a, b) => a.length - b.length || a.localeCompare(b));
fs.writeFileSync(path.join(PUB, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);

// ---------- llms.txt (shrnutí pro AI vyhledávače, NAP z firma.json) ----------
const known_ = (v) => (isPh(v) ? null : v);
const llms = [
  `# ${firma.nazev}`, '',
  '> Optické a datové sítě jako dodávka pro průmyslové areály, školy, nemocnice a zhotovitele staveb v Moravskoslezském kraji a okolí: optické trasy a páteře, strukturovaná kabeláž, OTDR měření a dokumentace, projekce slaboproudu a aktivní prvky.', '',
  '## Firma', '',
  `- Název: ${firma.nazev}`, `- IČO: ${firma.ico}, DIČ: ${firma.dic}`, `- Sídlo: ${adresa}`,
  ...(known_(firma.telefon) ? [`- Telefon: ${firma.telefon}`] : []),
  ...(known_(firma.email) ? [`- E-mail: ${firma.email}`] : []),
  `- Působnost: ${firma.pusobnost.join(', ')}`, `- Web: ${SITE}/`, '',
  '## Stránky', '',
  ...out.filter(([p]) => p.rel !== '404.html').sort(([a], [b]) => a.url.length - b.url.length || a.url.localeCompare(b.url)).map(([p]) => `- [${p.meta.ogTitle && p.url === '/' ? 'Úvod' : p.meta.title.replace(/\s*\|\s*MCnet$/, '')}](${SITE}${p.url}): ${p.meta.description}`),
  '',
];
fs.writeFileSync(path.join(PUB, 'llms.txt'), llms.join('\n'));

// ---------- souhrn placeholderů ----------
const ph = new Map();
for (const [page, html] of out) {
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const [tok] of text.matchAll(/\[[^\]\n<>"]{1,80}\]/g)) {
    if (!ph.has(tok)) ph.set(tok, new Set());
    ph.get(tok).add(page.url);
  }
}
const scan = (obj, prefix, acc) => {
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('_')) continue;
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string' && isPh(v) && v !== '') acc.push([key, v]);
    else if (v && typeof v === 'object') scan(v, key, acc);
  }
  return acc;
};
const dataPh = scan(firma, '', []);
const refPh = refs.map((r) => [r.nazev, scan(r, '', []).filter(([k]) => !k.startsWith('odstavce'))]);
let md = `# Placeholdery čekající na doplnění

Generováno skriptem \`node src/build.mjs\`. Po doplnění údajů v \`data/*.json\` spusť build znovu, tento seznam se aktualizuje.

## Firemní údaje (data/firma.json)

${dataPh.map(([k, v]) => `- \`${k}\`: ${v}`).join('\n')}
${firma.og_image ? '' : '- `og_image`: chybí vlastní fotka pro Open Graph (např. /img/og.jpg, 1200×630)\n'}
## Reference (data/reference.json)

Detailní stránky se generují až s \`"detail": true\`. Zatím: ${refs.filter((r) => r.detail).length} z ${refs.length}.

${refPh.map(([n, l]) => `### ${n}\n${l.map(([k, v]) => `- \`${k}\`: ${v}`).join('\n') || '- vše vyplněno'}`).join('\n\n')}

## Mimo data – k doplnění nebo rozhodnutí

- **Fotky ze staveb** (\`public/img/\`, WebP + JPEG, max. 1600 px): úvod 3×, služby 3×, Pro zhotovitele 1×, každá reference 1–2×. Zatím šedé bloky s popiskem.
- **PDF doklady** do \`public/doklady/\` s názvy z \`firma.json\` → po buildu se z „připravujeme“ stanou odkazy.
- **Další reference** „dle seznamu od Luboše“ – doplnit do \`data/reference.json\`.
- **Doba uložení nerealizovaných poptávek** na /ochrana-osobnich-udaju; text stránky nechat zkontrolovat (příjemci údajů).
- **Staré URL www.mcnet.cz** pro \`public/_redirects\` (dnes tam běží jen stránka „Vaše IP adresa“, bez sitemap).
- **HPE partnerství**: \`hpe_partner\` je \`false\`, web zmiňuje jen produkty HPE Aruba, ne partnerství.
- **NAP**: adresa je z ARES ve tvaru „J. Opletala 924“ (starý prototyp měl „Jana Opletala 924“) – stejný zápis použít v Google Business Profile a na firmy.cz.

## Výskyt na stránkách

| Placeholder | Stránky |
|---|---|
${[...ph.entries()].sort().map(([t, s]) => `| \`${t}\` | ${[...s].sort().join(', ')} |`).join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'PLACEHOLDERY.md'), md);

console.log(`Vygenerováno ${out.length} stránek, sitemap ${sitemapPages.length} URL, ${ph.size} různých placeholderů.`);
if (warnings.length) {
  console.log(`\nUpozornění (${warnings.length}):`);
  for (const w of warnings) console.log(' - ' + w);
  process.exitCode = 1;
}
