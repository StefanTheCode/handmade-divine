// Provera tekstova pre objave. Pokreće se sama pre svakog builda (npm run build),
// a ručno sa: npm run proveri
//
// GREŠKE (build ne prolazi):
//   - em crta (—) bilo gde u tekstovima sajta
//   - crta sa razmacima ( – ) umesto zareza ili tačke (raspon brojeva 20–25 je u redu)
//   - tipične AI fraze iz liste ispod
// UPOZORENJA za blog (build prolazi, ali popravi pre objave):
//   - nema kljucnaRec, ili je nema u naslovu, opisu ili prvom pasusu
//   - naslov duži od 60 znakova, opis kraći od 110 ili duži od 160
//   - manje od 3 interna linka, manje od 2 pitanja u FAQ, manje od 500 reči
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const BLOG = join(ROOT, 'src/content/blog');
// Tekstovi sajta koji se proveravaju na em crtu i AI fraze.
const DIRS = ['src/content', 'src/data', 'src/pages', 'src/components', 'src/layouts'];

// Fraze koje odaju AI tekst. Dopunjuj po potrebi (mala slova, može i regex).
const AI_FRAZE = [
  /evo (kako|šta|zašto|sta|zasto)\b/,
  /u današnjem (svetu|užurbanom)/,
  /nije tajna da/,
  /hajde da\b/,
  /zaron(imo|i u)/,
  /u svetu mode/,
  /ultimativn/,
  /sveobuhvatn/,
  /neizostavn/,
  /savršen spoj/,
  /ključno je\b/,
  /od ključnog značaja/,
  /\bbilo da (si|ste|je reč|je u pitanju|tražiš|tražite)/,
  /kada je (reč|u pitanju)/,
  /u ovom (tekstu|članku|vodiču) (ćemo|ćeš|ćete)/,
  /\botkrijte\b/,
  /magičn/,
  /besprekorn/,
  /na (viši|novi) nivo/,
  /nešto više od/,
  /više od običn/,
  /priča za sebe/,
  /koji se pamti/,
  /na ovom putovanju/,
  /\bdašak/,
  /neodoljiv/,
  /vanvremensk/,
  /must.?have/,
  /ne samo [^.!?\n]{0,60}već i/,
  /\bte čeka\b/,
  /^#+\s*zaključak/m,
  /u svetu (gde|u kom)/,
  /idealan izbor za svaku/,
];

const lower = (s) => s.toLocaleLowerCase('sr-Latn');
const fold = (s) =>
  lower(s).replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/đ/g, 'dj');
const STOP = new Set(['kako', 'koja', 'koji', 'koje', 'sta', 'uz', 'za', 'od', 'na', 'sa', 'se', 'da', 'i', 'a', 'u', 'je', 'ili']);
// Osnove reči (prva 4 slova), da „torbica“, „torbicu“ i „torbice“ budu ista reč.
const stems = (kw) =>
  fold(kw)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3 && !STOP.has(w))
    .map((w) => w.slice(0, 4));
const hasAll = (text, st) => {
  const words = fold(text).split(/[^a-z0-9]+/);
  return st.every((s) => words.some((w) => w.startsWith(s)));
};

function files(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...files(p));
    else if (/\.(md|mdx|astro|ts)$/.test(name)) out.push(p);
  }
  return out;
}

const errors = [];
const warnings = [];
const rel = (p) => relative(ROOT, p);

for (const d of DIRS) {
  let list = [];
  try {
    list = files(join(ROOT, d));
  } catch {
    continue;
  }
  for (const f of list) {
    const lines = readFileSync(f, 'utf8').split('\n');
    lines.forEach((line, i) => {
      const at = `${rel(f)}:${i + 1}`;
      if (line.includes('—')) errors.push(`${at}  em crta (—). Napiši rečenicu sa zarezom ili tačkom.`);
      if (/\S \u2013 \S/.test(line)) errors.push(`${at}  crta sa razmacima ( – ). Za raspon piši 20–25, inače zarez ili tačka.`);
      const l = lower(line);
      for (const re of AI_FRAZE) {
        if (re.test(l)) errors.push(`${at}  AI fraza „${l.match(re)[0]}“. Napiši to jednostavnije, svojim rečima.`);
      }
    });
  }
}

// SEO provera blog tekstova
for (const f of files(BLOG).filter((p) => p.endsWith('.md'))) {
  const raw = readFileSync(f, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) continue;
  const [, fm, body] = m;
  if (/^draft:\s*true/m.test(fm)) continue;
  const get = (k) => (fm.match(new RegExp(`^${k}:\\s*['"]?(.*?)['"]?\\s*$`, 'm')) || [])[1] || '';
  const title = get('title');
  const desc = get('description');
  const kw = get('kljucnaRec');
  const name = rel(f);

  const firstPara =
    body
      .replace(/<!--[\s\S]*?-->/g, '')
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !p.startsWith('#') && !p.startsWith('|') && !p.startsWith('>')) || '';
  const words = body.replace(/<!--[\s\S]*?-->/g, '').split(/\s+/).filter(Boolean).length;
  const links = (body.match(/\]\(\/[^)]*\)/g) || []).length;
  const faq = (fm.match(/^\s*- q:/gm) || []).length;

  if (!kw) warnings.push(`${name}  nema kljucnaRec u zaglavlju.`);
  else {
    const st = stems(kw);
    if (!hasAll(title, st)) warnings.push(`${name}  ključna reč „${kw}“ nije u naslovu.`);
    if (!hasAll(desc, st)) warnings.push(`${name}  ključna reč „${kw}“ nije u opisu (description).`);
    if (!hasAll(firstPara, st)) warnings.push(`${name}  ključna reč „${kw}“ nije u prvom pasusu.`);
  }
  if (title.length > 60) warnings.push(`${name}  naslov ima ${title.length} znakova (do 60, Google seče duže).`);
  if (desc.length < 110 || desc.length > 160)
    warnings.push(`${name}  opis ima ${desc.length} znakova (najbolje 110–160).`);
  if (links < 3) warnings.push(`${name}  samo ${links} interna linka (bar 3).`);
  if (faq < 2) warnings.push(`${name}  samo ${faq} pitanja u FAQ (bar 2).`);
  if (words < 500) warnings.push(`${name}  samo ${words} reči (tanak tekst).`);
}

if (warnings.length) {
  console.log(`\nUpozorenja (${warnings.length}):`);
  for (const w of warnings) console.log('  - ' + w);
}
if (errors.length) {
  console.error(`\nGreške u tekstovima (${errors.length}), build je zaustavljen:`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log(`\nTekstovi su u redu${warnings.length ? ' (pogledaj upozorenja)' : ''}.`);
