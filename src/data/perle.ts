// Boje perli i postave za konfigurator „Napravi svoju“.
// Dodaj ili izmeni boje ovde: id ide u link (npr. ?boja=rubin), label u poruku.

export type Perla = { id: string; label: string; hex: string; hex2?: string; model?: string };

export const perle: Perla[] = [
  { id: 'crna', label: 'Crna', hex: '#1c1719', model: 'The Afterparty' },
  { id: 'crno-srebrna', label: 'Crna i srebrna', hex: '#2a2a2e', hex2: '#b9bec6', model: 'Eclipsia' },
  { id: 'prelivajuca', label: 'Prelivajuća crna', hex: '#2b2347', hex2: '#3f5f73', model: 'Velvet Galaxy' },
  { id: 'biserna', label: 'Biserno bela', hex: '#f1ebdc', model: 'Pearl Étoile' },
  { id: 'roze', label: 'Roze', hex: '#ef9cc0', model: 'Rosie' },
  { id: 'rubin', label: 'Rubin crvena', hex: '#a0122d', model: 'Ruby Kiss' },
  { id: 'breskva', label: 'Breskva', hex: '#f2a66e', model: 'Apricot' },
  { id: 'zuta', label: 'Zlatno žuta', hex: '#e8c12c', model: 'Stella' },
  { id: 'zelena', label: 'Smaragdno zelena', hex: '#16774a', model: 'Fiona' },
  { id: 'plava', label: 'Safirno plava', hex: '#1d3b8f', model: 'Midnight Sapphire' },
  { id: 'braon', label: 'Čokoladno braon', hex: '#7b351b', model: 'Alex' },
  { id: 'kakao', label: 'Kakao braon', hex: '#8b3a1d', model: 'Cocoa Coast' },
];

export type Postava = { id: string; label: string; hex?: string };

export const postave: Postava[] = [
  { id: 'u-boji', label: 'Saten u boji perli' },
  { id: 'crna', label: 'Crni saten', hex: '#1d1418' },
  { id: 'bez', label: 'Bež saten', hex: '#d9c3a5' },
  { id: 'bela', label: 'Beli saten', hex: '#f4efe8' },
];

export const nosenja = {
  perle: 'Ručka od perli',
  lanac: 'Lanac preko ramena',
  oba: 'Ručka od perli i lanac',
} as const;

export const metali = {
  zlatni: 'Zlatni',
  srebrni: 'Srebrni',
} as const;

/** Model iz kolekcije → podrazumevane opcije konfiguratora (za link „Napravi u drugoj boji“). */
export const modelUKonfigurator: Record<string, { boja: string }> = {
  'the-afterparty': { boja: 'crna' },
  eclipsia: { boja: 'crno-srebrna' },
  apricot: { boja: 'breskva' },
  fiona: { boja: 'zelena' },
  'midnight-sapphire': { boja: 'plava' },
  alex: { boja: 'braon' },
  stella: { boja: 'zuta' },
  'ruby-kiss': { boja: 'rubin' },
  'pearl-etoile': { boja: 'biserna' },
  rosie: { boja: 'roze' },
  'cocoa-coast': { boja: 'kakao' },
  'velvet-galaxy': { boja: 'prelivajuca' },
};
