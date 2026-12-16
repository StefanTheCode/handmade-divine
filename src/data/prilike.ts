// Stranice po prilikama (SEO). Svaka ima svoju adresu, uvod, savete i FAQ.
import type { Prilika } from './torbice';

export type PrilikaStrana = {
  slug: string;
  /** Koje modele prikazuje (filter po prilici). Prazno = svi modeli. */
  prilika?: Prilika;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Kratak naziv za meni i kartice. */
  short: string;
  intro: string;
  /** Model čija fotka ide na karticu na početnoj. */
  coverModel: string;
  saveti: { naslov: string; tekst: string }[];
  faq: { q: string; a: string }[];
  /** Povezan članak sa bloga (slug), ako postoji. */
  blog?: string;
};

export const prilikeStrane: PrilikaStrana[] = [
  {
    slug: 'torbice-za-maturu',
    prilika: 'matura',
    title: 'Torbice za maturu',
    short: 'Za maturu',
    metaTitle: 'Torbice za maturu od perlica, ručno rađene | Handmade Divine',
    metaDescription:
      'Ručno rađene torbice od perlica za matursko veče. Izaberi model ili poruči torbicu u boji haljine. Izrada 20–25 dana, cena na upit.',
    intro:
      'Matura je veče koje se pamti po fotografijama, a torbica je na svakoj od njih. Ručno rađena torbica od perlica hvata svetlo bolje od bilo koje iz izloga, a možeš je poručiti u boji svoje haljine.',
    coverModel: 'ruby-kiss',
    saveti: [
      {
        naslov: 'Poruči na vreme',
        tekst:
          'Personalizovana torbica se izrađuje 20–25 dana. Ako maturu imaš u maju ili junu, javi se najkasnije početkom aprila, a najbolje čim izabereš haljinu.',
      },
      {
        naslov: 'Uskladi boju sa haljinom',
        tekst:
          'Uz crvenu haljinu idu crna, zlatna i biserna. Uz crnu skoro sve, od rubin crvene do srebrne. Uz pastelne boje najlepše stoje biserna i roze.',
      },
      {
        naslov: 'Izaberi kako ćeš je nositi',
        tekst:
          'Ručka od perlica je za nošenje u ruci i na fotografijama, a lanac je praktičniji za ples, jer ruke ostaju slobodne.',
      },
    ],
    faq: [
      {
        q: 'Koliko ranije treba poručiti torbicu za maturu?',
        a: 'Izrada traje 20–25 dana, pa poruči bar mesec dana pre mature. U aprilu i maju ima najviše porudžbina, pa je bolje javiti se ranije.',
      },
      {
        q: 'Može li torbica u boji moje haljine?',
        a: 'Može. Pošalji fotografiju haljine i pronaći ćemo perlice u najbližoj nijansi.',
      },
      {
        q: 'Šta stane u torbicu?',
        a: 'Telefon, ruž, ključevi i kartica. Za tačne mere konkretnog modela pošalji upit.',
      },
    ],
    blog: 'torbica-za-maturu-uz-haljinu',
  },
  {
    slug: 'torbice-za-svadbu',
    prilika: 'svadba',
    title: 'Torbice za svadbu',
    short: 'Za svadbu',
    metaTitle: 'Torbice za svadbu od perlica, za mladu i goste | Handmade Divine',
    metaDescription:
      'Biserne i torbice od perlica za svadbu, za mladu, kumu i goste. Ručno rađene, u boji po želji. Izrada 20–25 dana.',
    intro:
      'Na svadbi torbica treba da bude mala, lepa i da u nju stane telefon. Bilo da si mlada, kuma ili gošća, ručno rađena torbica od perlica je detalj koji se primećuje, a da ne skreće pažnju sa venčanice.',
    coverModel: 'pearl-etoile',
    saveti: [
      {
        naslov: 'Za mladu: biserna',
        tekst:
          'Biserne perle su tople bele boje, pa lepo idu uz krem i šampanj venčanice. Pearl Étoile je dobar početak, a možemo je izraditi i u drugom obliku.',
      },
      {
        naslov: 'Za goste: boja haljine ili neutralna',
        tekst:
          'Gošće najčešće biraju torbicu u boji haljine ili u neutralnoj nijansi koja ide uz sve, kao što su breskva, biserna ili zlatna.',
      },
      {
        naslov: 'Za kumu i drugarice: iste torbice',
        tekst:
          'Možemo izraditi više torbica u istoj boji, kao poklon kumama ili drugaricama mlade. Javi se ranije, jer se svaka niže ručno.',
      },
    ],
    faq: [
      {
        q: 'Mogu li da poručim više istih torbica?',
        a: 'Možeš. Svaka se izrađuje ručno, pa za više komada računaj na duži rok. Javi se što ranije.',
      },
      {
        q: 'Da li postoji torbica u beloj boji za mladu?',
        a: 'Da, biserne perle su tople bele boje i idu uz venčanicu. Pogledaj Pearl Étoile.',
      },
      {
        q: 'Mogu li da izaberem boju postave?',
        a: 'Možeš. Boju postave i detalje biraš kad poručuješ torbicu.',
      },
    ],
  },
  {
    slug: 'torbica-kao-poklon',
    title: 'Torbica od perlica kao poklon',
    short: 'Kao poklon',
    metaTitle: 'Torbica od perlica kao poklon za devojku, sestru, mamu | Handmade Divine',
    metaDescription:
      'Ručno rađena torbica od perlica kao poklon za rođendan, Valentinovo ili 8. mart. Izaberi model ili poruči u njenoj omiljenoj boji.',
    intro:
      'Ručno rađena torbica je poklon koji ne može da se kupi u tržnom centru. Izaberi model iz kolekcije ili je poruči u njenoj omiljenoj boji. Samo računaj na 20–25 dana izrade.',
    coverModel: 'rosie',
    saveti: [
      {
        naslov: 'Ne znaš koju boju?',
        tekst:
          'Pogledaj šta najčešće nosi. Ako nosi mnogo crne i bež, crna, biserna ili braon su siguran izbor. Ako voli boje, roze, zelena ili žuta će joj prirasti srcu.',
      },
      {
        naslov: 'Mini za svaki dan',
        tekst:
          'Mini torbica preko tela, kao Alex, nosi se i dan i veče, pa je poklon koji će zaista koristiti.',
      },
      {
        naslov: 'Planiraj unapred',
        tekst:
          'Za Valentinovo poruči do sredine januara, a za 8. mart do početka februara. Za rođendan računaj mesec dana unapred.',
      },
    ],
    faq: [
      {
        q: 'Koliko unapred treba poručiti poklon?',
        a: 'Personalizovana torbica se izrađuje 20–25 dana, pa poruči bar mesec dana pre datuma.',
      },
      {
        q: 'Mogu li da poručim torbicu kao iznenađenje?',
        a: 'Naravno. Napiši nam za koga je i šta voli, pa ćemo zajedno izabrati model i boju.',
      },
    ],
    blog: 'poklon-za-valentinovo-i-8-mart',
  },
];

export const getPrilikaStrana = (slug: string) => prilikeStrane.find((p) => p.slug === slug);
