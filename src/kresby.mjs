// Kresby na úvod a do hlaviček podstránek. Plochy jsou ve dvou modrých jako na mapce, barvu má jen vlákno.
const A = '#184263', B = '#245a85', C = '#0d2b45', W = '#ffffff';
const box = (x, y, w, h, f = A) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const okna = (x, y, cols, rows, dx, dy, w, h, f = B) => Array.from({ length: cols * rows }, (_, i) => box(x + (i % cols) * dx, y + Math.floor(i / cols) * dy, w, h, f)).join('');
const bod = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}"/>`;
const cara = (d, c, w = 3) => `${c === '#11161c' ? `<path d="${d}" fill="none" stroke="#8ba1b5" stroke-width="${w + 2.4}" stroke-linejoin="round"/>` : ''}<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pila = (x, y, n, w, h, dno, f = A) => `<path d="M${x} ${dno}V${y}${Array.from({ length: n }, () => `l${w} ${-h}v${h}`).join('')}V${dno}Z" fill="${f}"/>`;
// bílé a černé vlákno by na světlé, resp. tmavé ploše zmizelo, proto mají obrys
const OBRYS = { '#ffffff': '#8ba1b5', '#11161c': '#7790a6' };
export const vlakno = (d, c, w, cls = '') => `${OBRYS[c] ? `<path${cls} d="${d}" fill="none" stroke="${OBRYS[c]}" stroke-width="${w + 1.4}"/>` : ''}<path${cls} d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;

// Areál na úvodu jako pohled z výkresu: jen obrysy, bez ploch a bez rastru oken. Zem je na y = 440.
const obrys = (d, w = 1.5, c = '#7f9db8') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter"/>`;
const slabe = (d) => obrys(d, 1, '#3d6180');
export const arealBudovy = obrys('M652 440V250H756V440M646 250H762M690 250V236H718V250')
  + slabe('M652 288H756M652 326H756M652 364H756M652 402H756M678 440V414H700V440')
  + obrys('M776 440V334L830 300V334L884 300V334L938 300V334L992 300V440M798 440V384H846V440M916 440V384H964V440')
  + slabe('M776 348H992M798 398H846M798 412H846M798 426H846M916 398H964M916 412H964M916 426H964')
  + obrys('M1012 440L1017 112H1031L1036 440M1016 138H1032M1015.500 164H1032.500')
  + obrys('M1046 440V214H1126V440M1046 236H1126') + slabe('M1046 300H1126M1046 364H1126M1066 236V440M1106 236V440')
  + obrys('M1146 440V300H1336V440M1202 300V256H1262V300M1224 440V404H1250V440') + slabe('M1146 346H1336M1146 392H1336M1210 268H1254V290H1210Z')
  + obrys('M1356 440V372H1616V440M1640 440V300H1760V440') + slabe('M1408 372V440M1460 372V440M1512 372V440M1564 372V440M1640 346H1760M1640 392H1760')
  + obrys('M620 440H2800');
// konec každého z 12 vláken: na obrysu stavby, ne v ploše
export const arealKonce = [[704, 364], [728, 402], [803, 348], [857, 348], [911, 348], [965, 348], [1066, 236], [1086, 300], [1106, 236], [1166, 392], [1200, 346], [1232, 300]];
export const arealBody = arealKonce.map(([x, y], i) => `<path d="M${x - 5} ${y}H${x + 5}" stroke="#fff" stroke-width="3"/>`).join('');

// Hlavičky podstránek: výřez 560 × 360, vlákno přichází zleva na y = 322
const K = {
  'opticke-trasy': (c) => box(40, 120, 120, 160) + okna(54, 136, 4, 4, 26, 32, 14, 18) + pila(360, 190, 3, 56, 34, 280) + box(392, 228, 104, 52, B) + box(-20, 280, 620, 2, B)
    + box(196, 322 - 9, 130, 18, A) + cara('M-3000 322H404A16 16 0 0 0 420 306V212', c) + cara('M84 322A16 16 0 0 0 100 306V205', c) + bod(100, 205) + bod(420, 212),
  'strukturovana-kabelaz': (c) => box(150, 30, 300, 312) + [60, 124, 188].map((y) => box(166, y, 268, 40, B) + Array.from({ length: 12 }, (_, i) => box(176 + i * 21, y + 12, 14, 14, C)).join('')).join('')
    + box(166, 252, 268, 40, B)
    + cara('M120 322A16 16 0 0 0 136 306V115A8 8 0 0 1 144 107H407V86', c) + cara('M136 180A9 9 0 0 1 145 171H344V150', c) + cara('M136 244A9 9 0 0 1 145 235H281V214', c) + bod(407, 79, 6) + bod(344, 143, 6) + bod(281, 207, 6),
  'aktivni-prvky': (c) => box(60, 50, 440, 220) + box(68, 58, 138, 98, C) + box(214, 58, 138, 98, C) + box(360, 58, 132, 98, C) + box(68, 190, 284, 72, C) + box(360, 190, 132, 72, C)
    + [[137, 107], [283, 107], [426, 107], [210, 226]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="44" fill="${B}" opacity=".55"/><circle cx="${x}" cy="${y}" r="26" fill="${B}"/>`).join('')
    + cara('M-3000 322H410A16 16 0 0 0 426 306V107M426 173H137V107M283 173V107M210 173V226', c) + [[137, 107], [283, 107], [426, 107], [210, 226]].map(([x, y]) => bod(x, y)).join('') + box(408, 216, 36, 16, W),
  'mereni-a-dokumentace': (c) => [70, 130, 190, 250].map((y) => box(60, y, 440, 1.5, B)).join('') + [60, 170, 280, 390, 500].map((x) => box(x, 50, 1.5, 230, A)).join('')
    + cara('M-3000 322H20A16 16 0 0 0 36 306V100A16 16 0 0 1 52 84H60L196 112V76L204 118L324 142V150L440 174V104L450 262L474 250L500 264', c) + bod(200, 113) + bod(324, 146) + bod(440, 174),
  'projekce-slaboproudu': (c) => `<g fill="none" stroke="${B}" stroke-width="5"><path d="M70 40H490V280H70ZM70 150H190M230 150H330V40M330 190V280M330 150V156M400 190H490M330 190H362"/></g>` + box(440, 246, 34, 20, B)
    + cara('M-3000 322H441A16 16 0 0 0 457 306V256M457 256V172H110V80M210 172V80M300 172V240M410 172V80', c) + [[110, 80], [210, 80], [300, 240], [410, 80], [457, 256]].map(([x, y]) => bod(x, y)).join(''),
  'prumyslove-arealy': (c) => pila(20, 180, 4, 50, 32, 280) + box(48, 226, 40, 54, B) + box(112, 226, 40, 54, B) + `<path d="M250 280l5-250h16l5 250Z" fill="${B}"/>` + box(270, 120, 90, 160) + box(282, 136, 66, 24, B) + box(384, 200, 160, 80) + box(404, 232, 50, 48, B) + box(474, 232, 50, 48, B) + box(-20, 280, 620, 2, B)
    + cara('M-3000 322H448A16 16 0 0 0 464 306V216M79 322A16 16 0 0 0 95 306V205M299 322A16 16 0 0 0 315 306V190', c) + bod(95, 205) + bod(315, 190) + bod(464, 216),
  skoly: (c) => box(30, 110, 500, 170) + `<path d="M226 110L280 66L334 110Z" fill="${A}"/>` + okna(48, 128, 11, 3, 43, 48, 28, 28) + box(262, 224, 36, 56, C) + box(-20, 280, 620, 2, B)
    + cara('M-3000 322H264A16 16 0 0 0 280 306V94M280 210H105M280 210H449M280 162H148M280 162H492', c) + [[105, 210], [449, 210], [148, 162], [492, 162], [280, 94]].map(([x, y]) => bod(x, y)).join(''),
  zdravotnictvi: (c) => box(40, 40, 200, 240) + box(252, 120, 280, 160) + okna(56, 56, 5, 2, 36, 40, 22, 22) + okna(56, 146, 5, 1, 36, 40, 22, 22) + okna(56, 226, 5, 1, 36, 40, 22, 22) + okna(268, 136, 7, 1, 37, 40, 22, 22) + okna(268, 226, 7, 1, 37, 40, 22, 22)
    + box(40, 128, 200, 4, W) + box(40, 204, 492, 4, W) + box(244, 120, 4, 160, W) + box(-20, 280, 620, 2, B)
    + cara('M-3000 322H134A16 16 0 0 0 150 306V107M150 190H412M150 272H412', c) + [[150, 107], [150, 190], [412, 190], [412, 272]].map(([x, y]) => bod(x, y)).join(''),
  'obce-a-urady': (c) => box(60, 140, 440, 140) + okna(78, 158, 10, 3, 42, 38, 24, 22) + box(246, 56, 68, 224) + `<path d="M240 56L280 6L320 56Z" fill="${B}"/><circle cx="280" cy="88" r="15" fill="${B}"/>` + box(264, 232, 32, 48, C) + box(-20, 280, 620, 2, B)
    + cara('M-3000 322H264A16 16 0 0 0 280 306V120M280 208H132M280 208H426', c) + bod(132, 208) + bod(426, 208) + bod(280, 120),
  'pro-zhotovitele': (c) => box(130, 40, 300, 240, A) + `<rect x="160" y="66" width="240" height="188" rx="94" fill="${C}"/><rect x="186" y="92" width="188" height="136" rx="68" fill="${B}"/>` + box(236, 126, 88, 68, A) + [136, 150, 164, 178].map((y) => box(246, y, 68, 5, W)).join('')
    + cara('M-3000 322H94A16 16 0 0 0 110 306V96A16 16 0 0 1 126 80H306A80 80 0 0 1 306 240H254A74 74 0 0 1 180 166A26 26 0 0 1 206 140H246', c) + bod(250, 138),
};
export const maKresbu = (n) => !!K[n];
export const kresba = (n, c) => `<svg class="kresba" aria-hidden="true" width="560" height="360" viewBox="0 0 560 360">${K[n](c)}</svg>`;

// Tři trasy v Dětmarovicích: délka čáry odpovídá délce trasy, poloha objektů ne
export const schemaTeplarna = ([z, o, m]) => {
  const obj = (x, y, t, w = 92) => `<rect x="${x}" y="${y}" width="${w}" height="44" fill="#0d2b45"/><text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" fill="#fff">${t}</text>`;
  const n = (d, c) => vlakno(d, c, 3);
  return `<svg class="schema-tep" role="img" aria-label="Schéma tří tras: SO04 a SO09 300 metrů, SO06 a SO09 250 metrů, SO06 a dočasný velín 300 metrů" viewBox="0 0 380 420">
  ${n('M46 44V196A16 16 0 0 0 62 212H238', z)}${n('M284 234V274A16 16 0 0 1 268 290H62A16 16 0 0 0 46 306V330', o)}${n('M92 352H238', m)}
  ${obj(0, 20, 'SO04')}${obj(238, 190, 'SO09')}${obj(0, 330, 'SO06')}${obj(238, 330, 'Velín', 92)}
  <text x="62" y="130">300 metrů</text><text x="110" y="280">250 metrů</text><text x="114" y="400">300 metrů</text></svg>`;
};
