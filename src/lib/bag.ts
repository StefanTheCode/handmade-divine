// Crtež torbice od perlica (SVG) za konfigurator „Napravi svoju“.
// Radi i na serveru (statični primeri) i u pregledaču (živi prikaz).

export type BagOblik = 'preklop' | 'pismo' | 'rucka' | 'mini';
export type BagNosenje = 'perle' | 'lanac' | 'oba';
export type BagMetal = 'zlatni' | 'srebrni';

export type BagOptions = {
  oblik: BagOblik;
  boja: string;
  boja2?: string;
  nosenje: BagNosenje;
  metal: BagMetal;
  /** Boja postave koja se vidi između perli. */
  postava: string;
  /** Jedinstven prefiks za id-jeve, ako je više crteža na istoj strani. */
  id?: string;
};

function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex([r, g, b]: number[]) {
  return '#' + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
}
export function mix(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex(A.map((v, i) => v + (B[i] - v) * t));
}

const METAL = {
  zlatni: { base: '#b8923e', light: '#f1dc9c', dark: '#7c5f1d', ink: '#45330a' },
  srebrni: { base: '#a9aeb5', light: '#f3f5f7', dark: '#6b7078', ink: '#2f3237' },
};

type Shape = {
  body: string;
  flap?: string;
  handle?: string;
  chain: string;
  plate: [number, number];
  rings: [number, number][];
  shadow: [number, number, number];
};

// Geometrija oblika u viewBox 0 0 400 420.
const SHAPES: Record<BagOblik, Shape> = {
  preklop: {
    body: 'M98 196 H302 Q318 196 318 212 V338 Q318 354 302 354 H98 Q82 354 82 338 V212 Q82 196 98 196 Z',
    flap: 'M90 196 H310 V246 Q310 268 290 272 L222 284 Q200 288 178 284 L110 272 Q90 268 90 246 Z',
    handle: 'M122 200 C122 96 278 96 278 200',
    chain: 'M86 204 C40 120 120 34 200 34 C280 34 360 120 314 204',
    plate: [262, 326],
    rings: [
      [122, 200],
      [278, 200],
    ],
    shadow: [200, 366, 128],
  },
  pismo: {
    body: 'M86 210 H314 Q330 210 330 226 V334 Q330 350 314 350 H86 Q70 350 70 334 V226 Q70 210 86 210 Z',
    flap: 'M74 212 H326 L214 292 Q200 302 186 292 Z',
    handle: 'M132 214 C132 150 268 150 268 214',
    chain: 'M76 216 C30 130 110 40 200 40 C290 40 370 130 324 216',
    plate: [270, 322],
    rings: [
      [76, 216],
      [324, 216],
    ],
    shadow: [200, 362, 140],
  },
  rucka: {
    body: 'M122 190 H278 Q292 190 295 204 L318 336 Q321 356 302 356 H98 Q79 356 82 336 L105 204 Q108 190 122 190 Z',
    handle: 'M140 194 C134 44 266 44 260 194',
    chain: 'M110 198 C66 120 130 28 200 28 C270 28 334 120 290 198',
    plate: [262, 328],
    rings: [
      [140, 194],
      [260, 194],
    ],
    shadow: [200, 368, 130],
  },
  mini: {
    body: 'M150 236 H250 Q264 236 264 250 V336 Q264 350 250 350 H150 Q136 350 136 336 V250 Q136 236 150 236 Z',
    flap: 'M140 236 H260 V268 Q260 282 246 284 L216 288 Q200 290 184 288 L154 284 Q140 282 140 268 Z',
    handle: 'M160 240 C160 186 240 186 240 240',
    chain: 'M140 242 L92 0 M260 242 L308 0',
    plate: [232, 328],
    rings: [
      [140, 242],
      [260, 242],
    ],
    shadow: [200, 362, 76],
  },
};

export function bagSvg(o: BagOptions): string {
  const p = o.id ?? 'bag';
  const s = SHAPES[o.oblik];
  const m = METAL[o.metal];
  const c1 = o.boja;
  const c2 = o.boja2 ?? o.boja;
  const light1 = mix(c1, '#ffffff', 0.55);
  const dark1 = mix(c1, '#000000', 0.42);
  const light2 = mix(c2, '#ffffff', 0.55);
  const dark2 = mix(c2, '#000000', 0.42);
  const gap = o.postava;
  const outline = mix(c1, '#000000', 0.55);
  const beadHi = mix(c1, '#ffffff', 0.7);

  const showHandle = o.nosenje !== 'lanac' && s.handle;
  const showChain = o.nosenje !== 'perle';

  const beadGrad = (id: string, l: string, c: string, d: string) => `
    <radialGradient id="${id}" cx=".36" cy=".3" r=".78">
      <stop offset="0" stop-color="#fff" stop-opacity=".95"/>
      <stop offset=".18" stop-color="${l}"/>
      <stop offset=".55" stop-color="${c}"/>
      <stop offset="1" stop-color="${d}"/>
    </radialGradient>`;

  // Mreža perli: redovi su pomereni za pola perle, a između se vidi postava.
  const W = 18.75;
  const H = 16.25;
  const R = 5.45;
  const beadPattern = (id: string, extra: string) => `
    <pattern id="${id}" width="${W}" height="${H}" patternUnits="userSpaceOnUse" ${extra}>
      <rect width="${W}" height="${H}" fill="${gap}"/>
      ${[
        [W / 4, H / 4, 1],
        [(3 * W) / 4, (3 * H) / 4, 2],
        [W / 4 + W, H / 4, 1],
        [(3 * W) / 4 - W, (3 * H) / 4, 2],
        [W / 4, H / 4 + H, 1],
        [(3 * W) / 4, (3 * H) / 4 - H, 2],
      ]
        .map(([x, y, b]) => `<circle cx="${x}" cy="${y}" r="${R}" fill="url(#${p}-b${b})"/>`)
        .join('')}
    </pattern>`;

  const chain = (d: string) => `
    <path d="${d}" fill="none" stroke="${m.dark}" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="7 3.5"/>
    <path d="${d}" fill="none" stroke="${m.light}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="7 3.5" stroke-dashoffset="-1.5"/>`;

  const beadedHandle = (d: string) => `
    <path d="${d}" fill="none" stroke="${dark1}" stroke-width="13" stroke-linecap="round" stroke-dasharray="0 12.5"/>
    <path d="${d}" fill="none" stroke="${c1}" stroke-width="10.5" stroke-linecap="round" stroke-dasharray="0 12.5"/>
    <path d="${d}" fill="none" stroke="${beadHi}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0 12.5" transform="translate(-1.8 -1.8)" opacity=".9"/>`;

  const [px, py] = s.plate;

  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prikaz torbice">
  <defs>
    ${beadGrad(`${p}-b1`, light1, c1, dark1)}
    ${beadGrad(`${p}-b2`, light2, c2, dark2)}
    ${beadPattern(`${p}-beads`, '')}
    ${beadPattern(`${p}-beads-flap`, 'patternTransform="translate(9.4 3)"')}
    <linearGradient id="${p}-metal" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${m.base}"/>
      <stop offset=".45" stop-color="${m.light}"/>
      <stop offset=".7" stop-color="${m.base}"/>
      <stop offset="1" stop-color="${m.light}"/>
    </linearGradient>
  </defs>

  <ellipse cx="${s.shadow[0]}" cy="${s.shadow[1]}" rx="${s.shadow[2]}" ry="9" fill="#3b2330" opacity=".12"/>

  ${showChain ? chain(s.chain) : ''}
  ${showHandle ? beadedHandle(s.handle!) : ''}

  <path d="${s.body}" fill="url(#${p}-beads)" stroke="${outline}" stroke-opacity=".35" stroke-width="1.5"/>
  ${
    s.flap
      ? `<path d="${s.flap}" fill="#000" opacity=".22" transform="translate(0 5)"/>
         <path d="${s.flap}" fill="url(#${p}-beads-flap)" stroke="${outline}" stroke-opacity=".5" stroke-width="1.6"/>`
      : ''
  }

  ${s.rings
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="${m.dark}" stroke-width="3.4"/><circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="${m.light}" stroke-width="1.2" stroke-dasharray="6 30"/>`,
    )
    .join('')}

  <g transform="translate(${px - 32} ${py - 9})">
    <rect width="64" height="18" rx="2" fill="url(#${p}-metal)" stroke="${m.dark}" stroke-opacity=".5"/>
    <circle cx="5" cy="9" r="1.6" fill="${m.dark}"/>
    <circle cx="59" cy="9" r="1.6" fill="${m.dark}"/>
    <text x="32" y="12.6" text-anchor="middle" font-family="'Bodoni Moda Variable', Georgia, serif" font-style="italic" font-size="9.5" fill="${m.ink}">Divine Bags</text>
  </g>
</svg>`;
}
