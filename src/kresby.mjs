// Vlákna v barvách značení. Žádné ilustrace budov (Luboš 1. 1. 2027: „extrémní AI vzhled“).
// Bílé a černé vlákno by na světlé, resp. tmavé ploše zmizelo, proto mají obrys.
const OBRYS = { '#ffffff': '#8ba1b5', '#11161c': '#5f7891' };
export const vlakno = (d, c, w, cls = '') => `${OBRYS[c] ? `<path${cls} d="${d}" fill="none" stroke="${OBRYS[c]}" stroke-width="${w + 1.4}"/>` : ''}<path${cls} d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
export const koncovka = (x, y, c, w = 42, h = 12) => `<g class="kn" fill="${c}"${OBRYS[c] && c !== '#ffffff' ? ` stroke="${OBRYS[c]}" stroke-width=".7"` : ''}><rect x="${x}" y="${y - h * .3}" width="7" height="${h * .6}"/><rect x="${x + 6}" y="${y - h / 2}" width="${w}" height="${h}" rx="1.5"/></g>`;
// Obálka profilu na mobil: svazek přichází zleva, stoupá a rozchází se do koncovek
export const obalkaMobil = (V) => `<svg class="obalka" aria-hidden="true" viewBox="0 0 390 300" preserveAspectRatio="xMaxYMid meet">${V.map((c, n) => {
  const i = 11 - n, y = 290 - n * 7, r = 20 + i * 7, xv = 150 + i * 7, yp = 24 + i * 13, r2 = 20 + (11 - i) * 5;
  return vlakno(`M-2000 ${y}H130A${r} ${r} 0 0 0 ${xv} ${y - r}V${yp + r2}A${r2} ${r2} 0 0 1 ${xv + r2} ${yp}H344`, c, 3.4) + koncovka(342, yp, c, 46, 9);
}).join('')}</svg>`;
