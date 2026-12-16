import type { ImageMetadata } from 'astro';

import theAfterparty from '../assets/torbice/the-afterparty.jpg';
import theAfterparty2 from '../assets/torbice/the-afterparty-2.jpg';
import eclipsia from '../assets/torbice/eclipsia.jpg';
import eclipsia2 from '../assets/torbice/eclipsia-2.jpg';
import apricot from '../assets/torbice/apricot.jpg';
import apricot2 from '../assets/torbice/apricot-2.jpg';
import fiona from '../assets/torbice/fiona.jpg';
import fiona2 from '../assets/torbice/fiona-2.jpg';
import midnightSapphire from '../assets/torbice/midnight-sapphire.jpg';
import alex from '../assets/torbice/alex.jpg';
import alex2 from '../assets/torbice/alex-2.jpg';
import stella from '../assets/torbice/stella.jpg';
import rubyKiss from '../assets/torbice/ruby-kiss.jpg';
import rubyKiss2 from '../assets/torbice/ruby-kiss-2.jpg';
import pearlEtoile from '../assets/torbice/pearl-etoile.jpg';
import pearlEtoile2 from '../assets/torbice/pearl-etoile-2.jpg';
import rosie from '../assets/torbice/rosie.jpg';
import rosie2 from '../assets/torbice/rosie-2.jpg';
import cocoaCoast from '../assets/torbice/cocoa-coast.jpg';
import cocoaCoast2 from '../assets/torbice/cocoa-coast-2.jpg';
import velvetGalaxy from '../assets/torbice/velvet-galaxy.jpg';
import velvetGalaxy2 from '../assets/torbice/velvet-galaxy-2.jpg';

/* ---------- Rečnici (koriste ih filteri, prilike i konfigurator) ---------- */

export const prilike = {
  matura: 'Matura',
  svadba: 'Svadba',
  vece: 'Večernji izlazak',
  'svaki-dan': 'Svaki dan',
  leto: 'Leto',
} as const;
export type Prilika = keyof typeof prilike;

export const bojeGrupe = {
  crna: 'Crna',
  bela: 'Bela i biserna',
  roze: 'Roze i crvena',
  plava: 'Plava',
  zelena: 'Zelena',
  topla: 'Žuta i narandžasta',
  braon: 'Braon',
} as const;
export type BojaGrupa = keyof typeof bojeGrupe;

export const oblici = {
  preklop: 'Sa preklopom',
  pismo: 'Pismo (clutch)',
  rucka: 'Sa ručkom',
  mini: 'Mini',
} as const;
export type Oblik = keyof typeof oblici;

/* ---------- Model ---------- */

export type Torbica = {
  slug: string;
  name: string;
  /** Boja kako se prikazuje na sajtu. */
  colorName: string;
  /** Hex boja perlice pored imena. */
  swatch: string;
  /** Za prelivajuće ili dvobojne perlice: drugi ton. */
  swatch2?: string;
  bojaGrupa: BojaGrupa;
  oblik: Oblik;
  /** Kako se nosi, npr. „Ručka od perlica i srebrni lanac“. */
  nosenje: string;
  prilike: Prilika[];
  description: string;
  /** Duži tekst za stranicu modela (opciono). */
  story?: string;
  image: ImageMetadata;
  alt: string;
  /** Dodatne fotke za galeriju na stranici modela. */
  gallery?: { image: ImageMetadata; alt: string }[];
  /** Gde je fokus fotke kad se seče (CSS object-position). */
  focus?: string;
  /** Opciono: dimenzije, npr. „20 × 12 × 6 cm“. Prikazuju se tek kad se upišu. */
  dimenzije?: string;
  /** Opciono: video iz reelsa, fajl u public/video/, npr. '/video/ruby-kiss.mp4'. */
  video?: string;
  /** Objava na Instagramu. */
  instagram?: string;
};

// Redosled = redosled na sajtu (najnovije prvo).
// Opisi su iz objava na Instagramu. Oblik, nošenje i prilike su procenjeni sa fotografija: PROVERI.
export const torbice: Torbica[] = [
  {
    slug: 'the-afterparty',
    name: 'The Afterparty',
    colorName: 'crna sa zlatnim detaljima',
    swatch: '#1c1719',
    swatch2: '#c9a24e',
    bojaGrupa: 'crna',
    oblik: 'rucka',
    nosenje: 'Ručka od perlica',
    prilike: ['vece', 'matura'],
    description:
      'Jer najbolji deo večeri ponekad počinje tek posle ponoći. Crne perlice, zlatni detalji i doza glamura.',
    story:
      'Crna torbica ide uz gotovo sve, a The Afterparty je pravi primer toga. Fasetirane crne perlice hvataju svetlo kad se pomeraju, a zlatna pločica Divine Bags daje joj završni sjaj. Ručka od perlica je dovoljno duga da se torbica nosi u ruci ili na podlaktici.',
    image: theAfterparty,
    alt: 'Crna torbica od perlica sa zlatnom pločicom, pored crnih čizama',
    gallery: [{ image: theAfterparty2, alt: 'Crna torbica od perlica sa ručkom, u ruci, ispred kamenog zida' }],
    focus: '50% 70%',
    instagram: 'https://www.instagram.com/p/Dgidp7SjVun/',
  },
  {
    slug: 'eclipsia',
    name: 'Eclipsia',
    colorName: 'crna i srebrna',
    swatch: '#2a2a2e',
    swatch2: '#c8ccd2',
    bojaGrupa: 'crna',
    oblik: 'preklop',
    nosenje: 'Ručka od perlica i srebrni lanac',
    prilike: ['vece', 'matura'],
    description:
      'Inspirisana sjajem punog meseca i mistikom noćnog neba. Crne perle i srebrni odsjaji u jednom upečatljivom komadu.',
    story:
      'Eclipsia je nastala od nečije zamisli: klijentkinja je želela torbicu koja izgleda kao noćno nebo. Crne i prozirne ispucale perle se smenjuju, pa torbica izgleda drugačije pod svakim svetlom. Srebrni lanac omogućava nošenje preko ramena.',
    image: eclipsia,
    alt: 'Crno-srebrna torbica od perlica sa srebrnim lancem na belom stolu',
    gallery: [{ image: eclipsia2, alt: 'Eclipsia sa ručkom od perlica i srebrnim lancem, ispred drvenog zida' }],
    focus: '50% 45%',
    instagram: 'https://www.instagram.com/p/Df7xoGwjaLe/',
  },
  {
    slug: 'apricot',
    name: 'Apricot',
    colorName: 'breskva',
    swatch: '#f2a66e',
    bojaGrupa: 'topla',
    oblik: 'pismo',
    nosenje: 'Srebrni lanac',
    prilike: ['svadba', 'matura', 'leto'],
    description:
      'Nežna nijansa breskve. Mali statement komad koji svakom outfitu daje dozu ženstvenosti i elegancije.',
    story:
      'Apricot je torbica u obliku pisma, dovoljno velika za telefon, ruž i ključeve. Boja breskve lepo stoji uz crvenu, belu i bež, pa je česta izbor za svadbe i letnje proslave.',
    image: apricot,
    alt: 'Torbica od perlica boje breskve u ruci, pored buketa ruža',
    gallery: [{ image: apricot2, alt: 'Torbica Apricot u obliku pisma uz bordo haljinu' }],
    focus: '50% 60%',
    instagram: 'https://www.instagram.com/p/Dffm1IZjYMa/',
  },
  {
    slug: 'fiona',
    name: 'Fiona',
    colorName: 'smaragdno zelena',
    swatch: '#16774a',
    bojaGrupa: 'zelena',
    oblik: 'preklop',
    nosenje: 'Ručka od perlica',
    prilike: ['svadba', 'svaki-dan'],
    description:
      'Zamišljena baš po meri klijentkinje: boja, detalji i postava birani su po njenoj želji.',
    story:
      'Fiona je primer personalizovane torbice: klijentkinja je izabrala boju perlica, postavu i detalje, a mi smo je izradili po njenoj zamisli. Smaragdno zelene fasetirane perle izgledaju kao staklo na suncu.',
    image: fiona,
    alt: 'Zelena torbica od perlica sa ručkom, uz bež sako',
    gallery: [{ image: fiona2, alt: 'Zelena torbica Fiona sa preklopom i zlatnom pločicom, u rukama' }],
    focus: '50% 55%',
    instagram: 'https://www.instagram.com/p/DfAgnRZjQxw/',
  },
  {
    slug: 'midnight-sapphire',
    name: 'Midnight Sapphire',
    colorName: 'safirno plava',
    swatch: '#1d3b8f',
    bojaGrupa: 'plava',
    oblik: 'preklop',
    nosenje: 'Ručka od perlica',
    prilike: ['vece', 'matura'],
    description:
      'Svetlucave perlice u dubokim plavim tonovima koji dolaze do izražaja pod svakim svetlom.',
    image: midnightSapphire,
    alt: 'Tamnoplava svetlucava torbica od perlica uz crnu jaknu',
    focus: '55% 50%',
    instagram: 'https://www.instagram.com/p/Del8uy7DTmu/',
  },
  {
    slug: 'alex',
    name: 'Alex',
    colorName: 'čokoladno braon',
    swatch: '#7b351b',
    bojaGrupa: 'braon',
    oblik: 'mini',
    nosenje: 'Ručka i dugačak kaiš od perlica (može i zlatni lanac)',
    prilike: ['svaki-dan', 'leto'],
    description:
      'Mala, upečatljiva i unikatna. Za svaki dan i za posebne prilike. Može i sa metalnim zlatnim lancem.',
    story:
      'Alex je mini torbica koja se nosi preko tela, pa su ruke slobodne. Stane telefon, kartica i ruž. Na zahtev se umesto kaiša od perlica stavlja metalni zlatni lanac.',
    image: alex,
    alt: 'Mala braon torbica od perlica u ruci, ispred zida od cigle',
    gallery: [{ image: alex2, alt: 'Mini torbica Alex nošena preko tela, uz farmerke' }],
    focus: '50% 45%',
    instagram: 'https://www.instagram.com/p/DePUUzXjf8A/',
  },
  {
    slug: 'stella',
    name: 'Stella',
    colorName: 'zlatno žuta',
    swatch: '#e8c12c',
    bojaGrupa: 'topla',
    oblik: 'pismo',
    nosenje: 'Lanac',
    prilike: ['leto', 'svadba'],
    description:
      'Žuta torbica koja ne prolazi neprimećeno. Perlice, saten i detalji koje ćeš želeti da vidiš izbliza.',
    image: stella,
    alt: 'Žuta torbica od perlica sa lancem, uz cvetni kombinezon',
    focus: '50% 70%',
    instagram: 'https://www.instagram.com/p/Dd_TSEgjchG/',
  },
  {
    slug: 'ruby-kiss',
    name: 'Ruby Kiss',
    colorName: 'rubin crvena',
    swatch: '#a0122d',
    bojaGrupa: 'roze',
    oblik: 'pismo',
    nosenje: 'Lanac',
    prilike: ['matura', 'vece', 'svadba'],
    description: 'Model u boji rubina, sa dozom elegancije koja ne prolazi nezapaženo.',
    story:
      'Ruby Kiss je torbica u obliku pisma, u dubokoj crvenoj boji. Lepo stoji uz crnu i belu haljinu, a uz crvenu daje usklađen, monohromatski izgled.',
    image: rubyKiss,
    alt: 'Crvena torbica od perlica sa srebrnom pločicom na belom krznu',
    gallery: [{ image: rubyKiss2, alt: 'Crvena torbica Ruby Kiss u obliku pisma, uz crvenu haljinu' }],
    focus: '50% 70%',
    instagram: 'https://www.instagram.com/p/DdjQ_uPDRim/',
  },
  {
    slug: 'pearl-etoile',
    name: 'Pearl Étoile',
    colorName: 'biserno bela',
    swatch: '#f1ebdc',
    bojaGrupa: 'bela',
    oblik: 'preklop',
    nosenje: 'Ručka od perlica',
    prilike: ['svadba', 'matura'],
    description: 'Za sve one trenutke kada želiš da outfit izgleda posebno.',
    story:
      'Pearl Étoile je izrađena od bisernih perli. Topla bela boja ide uz venčanice i svetle haljine, pa je česta izbor mlada i kumova.',
    image: pearlEtoile,
    alt: 'Torbica od bisernih perli uz roze cvetnu haljinu',
    gallery: [{ image: pearlEtoile2, alt: 'Biserna torbica Pearl Étoile sa preklopom, u ruci, ispred zelenila' }],
    focus: '45% 72%',
    instagram: 'https://www.instagram.com/p/DdYxLSeDVsx/',
  },
  {
    slug: 'rosie',
    name: 'Rosie',
    colorName: 'roze',
    swatch: '#ef9cc0',
    bojaGrupa: 'roze',
    oblik: 'preklop',
    nosenje: 'Ručka od perlica',
    prilike: ['matura', 'svadba'],
    description: 'Jer posebni outfiti zaslužuju posebnu torbicu.',
    story:
      'Rosie je izrađena od prozirnih roze perli sa prelivom, pa ima blagi sjaj duginih boja. Preklop u obliku srca i satenska postava daju joj romantičan izgled.',
    image: rosie,
    alt: 'Roze torbica od perlica sa ručkom i preklopom, na bež pozadini',
    gallery: [{ image: rosie2, alt: 'Roze torbica Rosie na zlatnom stalku' }],
    focus: '50% 55%',
    instagram: 'https://www.instagram.com/p/DcjXBRVNG2N/',
  },
  {
    slug: 'cocoa-coast',
    name: 'Cocoa Coast',
    colorName: 'kakao braon',
    swatch: '#8b3a1d',
    bojaGrupa: 'braon',
    oblik: 'preklop',
    nosenje: 'Ručka od perlica',
    prilike: ['leto', 'svaki-dan'],
    description: 'Mali komad leta, satkan od sjaja i toplih tonova.',
    image: cocoaCoast,
    alt: 'Braon torbica od perlica na ležaljci na plaži',
    gallery: [{ image: cocoaCoast2, alt: 'Torbica Cocoa Coast ispred suncobrana na plaži' }],
    focus: '55% 60%',
    instagram: 'https://www.instagram.com/p/DcHD7I8Df0z/',
  },
  {
    slug: 'velvet-galaxy',
    name: 'Velvet Galaxy',
    colorName: 'prelivajuća crna',
    swatch: '#2b2347',
    swatch2: '#5fb3a5',
    bojaGrupa: 'crna',
    oblik: 'rucka',
    nosenje: 'Ručka od perlica i zlatni lanac',
    prilike: ['vece', 'leto'],
    description:
      'Sjaj koji se menja sa svakim korakom. Ručno izrađena torbica koja donosi dašak glamura u svaki trenutak.',
    story:
      'Velvet Galaxy je izrađena od tamnih perli sa prelivom, pa se na suncu presijavaju u plavoj, ljubičastoj i zelenoj. Zlatni lanac omogućava nošenje preko ramena.',
    image: velvetGalaxy,
    alt: 'Crna prelivajuća torbica od perlica sa zlatnim lancem, uz roze haljinu',
    gallery: [{ image: velvetGalaxy2, alt: 'Torbica Velvet Galaxy na drvenom molu u zalazak sunca' }],
    focus: '50% 62%',
    instagram: 'https://www.instagram.com/p/Dbk09iCDR-r/',
  },
];

export const getTorbica = (slug: string) => torbice.find((t) => t.slug === slug);

export const beadStyle = (t: Pick<Torbica, 'swatch' | 'swatch2'>) =>
  `--c: ${t.swatch}; --c2: ${t.swatch2 ?? t.swatch}`;

/** Slični modeli: ista grupa boja ili zajednička prilika, bez samog modela. */
export function slicni(t: Torbica, n = 4): Torbica[] {
  const score = (o: Torbica) =>
    (o.bojaGrupa === t.bojaGrupa ? 2 : 0) +
    o.prilike.filter((p) => t.prilike.includes(p)).length +
    (o.oblik === t.oblik ? 1 : 0);
  return torbice
    .filter((o) => o.slug !== t.slug)
    .map((o) => ({ o, s: score(o) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((x) => x.o);
}
