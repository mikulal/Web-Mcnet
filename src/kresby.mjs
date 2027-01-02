// Kresby na úvod a do hlaviček podstránek: obrysy jako na výkresu (Luboš 1. 1. 2027 vybral variantu B). Barvu má jen vlákno.
const cara = (d, c, w = 3) => `${c === '#11161c' ? `<path d="${d}" fill="none" stroke="#8ba1b5" stroke-width="${w + 2.4}" stroke-linejoin="round"/>` : ''}<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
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

// Hlavičky podstránek: výřez 560 × 360, obrysy jako na výkresu, vlákno přichází zleva na y = 322
const zn = (x, y) => `<path d="M${x - 5} ${y}H${x + 5}" stroke="#fff" stroke-width="3"/>`;
const zem = obrys('M-20 280H620');
const rada = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const K = {
  'opticke-trasy': (c) => obrys('M40 280V120H160V280M34 120H166M84 120V106H116V120') + slabe('M40 160H160M40 200H160M40 240H160')
    + obrys('M360 280V190L416 156V190L472 156V190L528 156V280M392 280V226H496V280') + slabe('M360 204H528M392 244H496M392 262H496') + zem + slabe('M196 312H326V332H196Z')
    + cara('M-3000 322H404A16 16 0 0 0 420 306V204', c) + cara('M84 322A16 16 0 0 0 100 306V200', c) + zn(100, 200) + zn(420, 204),
  'strukturovana-kabelaz': (c) => obrys('M150 30H450V342H150Z') + slabe('M162 30V342M438 30V342') + [60, 124, 188, 252].map((y) => obrys(`M162 ${y}H438V${y + 40}H162Z`)).join('')
    + slabe([60, 124, 188].map((y) => rada(12, (i) => `M${176 + i * 21} ${y + 13}h13v13h-13Z`)).join(''))
    + cara('M-3000 322H120A16 16 0 0 0 136 306V115A8 8 0 0 1 144 107H414V86', c) + cara('M136 180A9 9 0 0 1 145 171H351V150', c) + cara('M136 244A9 9 0 0 1 145 235H288V214', c) + zn(414, 86) + zn(351, 150) + zn(288, 214),
  'aktivni-prvky': (c) => obrys('M60 50H500V270H60ZM60 160H180M220 160H330M370 160H500M210 50V160M356 50V160M60 186H110M150 186H356V270M356 186H400M440 186H500')
    + [[137, 107], [283, 107], [426, 107], [210, 226]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#3d6180" stroke-dasharray="3 4"/>`).join('') + obrys('M408 222H444V238H408Z')
    + cara('M-3000 322H410A16 16 0 0 0 426 306V107M426 173H137V107M283 173V107M210 173V226', c) + [[137, 107], [283, 107], [426, 107], [210, 226]].map(([x, y]) => zn(x, y)).join(''),
  'mereni-a-dokumentace': (c) => slabe('M60 70H500M60 130H500M60 190H500M60 250H500M170 50V280M280 50V280M390 50V280M500 50V280') + obrys('M60 50V280H500')
    + cara('M-3000 322H20A16 16 0 0 0 36 306V100A16 16 0 0 1 52 84H60L196 112V76L204 118L324 142V150L440 174V104L450 262L474 250L500 264', c),
  'projekce-slaboproudu': (c) => obrys('M70 40H490V280H70ZM78 48H482V272H78ZM78 150H190M230 150H330V48M330 190V272M400 190H482M330 190H362') + slabe('M190 150A40 40 0 0 1 230 110V150M362 190A38 38 0 0 1 400 228V190M70 20H490M70 14V26M330 14V26M490 14V26') + obrys('M440 244H474V266H440Z')
    + cara('M-3000 322H441A16 16 0 0 0 457 306V256M457 256V172H110V80M210 172V80M300 172V240M410 172V80', c) + [[110, 80], [210, 80], [300, 240], [410, 80], [457, 256]].map(([x, y]) => zn(x, y)).join(''),
  'prumyslove-arealy': (c) => obrys('M20 280V180L70 148V180L120 148V180L170 148V180L220 148V280M48 280V226H88V280M130 280V226H170V280') + slabe('M20 194H220M48 244H88M48 262H88M130 244H170M130 262H170')
    + obrys('M244 280L249 30H263L268 280M248 56H264M247.500 82H264.500M280 280V120H370V280M280 142H370') + slabe('M280 196H370M280 238H370')
    + obrys('M392 280V200H548V280M410 280V232H454V280M486 280V232H530V280') + slabe('M392 214H548M410 250H454M486 250H530') + zem
    + cara('M-3000 322H454A16 16 0 0 0 470 306V214M93 322A16 16 0 0 0 109 306V194M309 322A16 16 0 0 0 325 306V142', c) + zn(109, 194) + zn(325, 142) + zn(470, 214),
  skoly: (c) => obrys('M30 280V110H530V280M222 110L280 66L338 110M262 280V232H298V280') + slabe('M30 166H530M30 222H530M222 110V280M338 110V280M76 110V280M176 110V280M384 110V280M484 110V280') + zem
    + cara('M-3000 322H264A16 16 0 0 0 280 306V94M280 222H126M280 222H434M280 166H76M280 166H484', c) + [[126, 222], [434, 222], [76, 166], [484, 166], [280, 94]].map(([x, y]) => zn(x, y)).join(''),
  zdravotnictvi: (c) => obrys('M40 280V40H240V280M240 120H532V280M110 40V24H170V40') + slabe('M40 84H240M40 128H240M40 240H532M240 164H532') + obrys('M40 204H532M248 120V280', 3, '#c6d2dd') + zem
    + cara('M-3000 322H134A16 16 0 0 0 150 306V84M150 164H412M150 240H412', c) + [[150, 84], [412, 164], [412, 240]].map(([x, y]) => zn(x, y)).join(''),
  'obce-a-urady': (c) => obrys('M60 280V140H246M314 140H500V280M246 280V56H314V280M238 56L280 10L322 56ZM264 280V236H296V280') + `<circle cx="280" cy="88" r="14" fill="none" stroke="#7f9db8" stroke-width="1.5"/>` + slabe('M60 186H246M60 232H246M314 186H500M314 232H500M122 140V280M184 140V280M376 140V280M438 140V280') + zem
    + cara('M-3000 322H264A16 16 0 0 0 280 306V120M280 186H122M280 186H438', c) + zn(122, 186) + zn(438, 186) + zn(280, 120),
  'pro-zhotovitele': (c) => obrys('M130 40H430V280H130Z') + obrys('M254 66H306A94 94 0 0 1 306 254H254A94 94 0 0 1 254 66Z') + slabe('M254 96H306A64 64 0 0 1 306 224H254A64 64 0 0 1 254 96Z') + obrys('M236 126H324V194H236Z') + slabe('M246 140H314M246 153H314M246 166H314M246 179H314')
    + `<g fill="none" stroke="#7f9db8" stroke-width="1.5"><circle cx="146" cy="56" r="5"/><circle cx="414" cy="56" r="5"/><circle cx="146" cy="264" r="5"/><circle cx="414" cy="264" r="5"/></g>`
    + cara('M-3000 322H94A16 16 0 0 0 110 306V96A16 16 0 0 1 126 80H306A80 80 0 0 1 306 240H254A74 74 0 0 1 180 166A26 26 0 0 1 206 140H246', c) + zn(250, 140),
};
// Rozestavěná budova s jeřábem, jen pro ukázku zakázky u zhotovitelů
K.stavba = (c) => obrys('M120 280V110H380V280M120 166H380M120 222H380M206 110V280M294 110V280') + slabe('M120 110V84M206 110V84M294 110V84M380 110V84M120 166L206 222M206 166L120 222') + obrys('M438 280V20H456V280M438 44H200M456 44H520V62H492V44M438 44L447 4L456 44M447 4L250 44M447 4L512 44M252 44V76M244 76H260')
  + slabe('M438 72L456 98L438 124L456 150L438 176L456 202L438 228L456 254M424 280H470') + zem
  + cara('M-3000 322H234A16 16 0 0 0 250 306V166M250 222H163M250 222H337M250 166H337', c) + zn(163, 222) + zn(337, 222) + zn(337, 166) + zn(250, 166);
// Město s vlastní sítí: řada domů, věž a smyčka vlákna pod nimi
K.mesto = (c) => obrys('M20 280V150H110V280M110 280V186L150 154L190 186V280M190 280V96H206V60L224 22L242 60V96H258V280M258 280V170H340V280M340 280V200L376 170L412 200V280M412 280V120H540V280') + slabe('M20 192H110M20 236H110M206 96H242M258 206H340M258 242H340M412 160H540M412 200H540M412 240H540') + zem
  + cara('M-3000 322H460A16 16 0 0 0 476 306V160M49 322A16 16 0 0 0 65 306V192M134 322A16 16 0 0 0 150 306V220M208 322A16 16 0 0 0 224 306V120M283 322A16 16 0 0 0 299 306V206M360 322A16 16 0 0 0 376 306V230', c) + [[476, 160], [65, 192], [150, 220], [224, 120], [299, 206], [376, 230]].map(([x, y]) => zn(x, y)).join('');
export const maKresbu = (n) => !!K[n];
export const kresba = (n, c) => `<svg class="kresba" aria-hidden="true" width="560" height="360" viewBox="0 0 560 360">${K[n](c)}</svg>`;
