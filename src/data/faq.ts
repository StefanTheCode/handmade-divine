import { site } from './site';

// Odgovori označeni sa "PROVERI" su pretpostavke: potvrdi ih ili izmeni pre objave.
export const faq = [
  {
    q: 'Koliko košta torbica?',
    a: 'Cena zavisi od modela, veličine i perlica koje izabereš. Pošalji poruku sa imenom modela ili svojom idejom i dobićeš tačnu cenu.',
  },
  {
    q: 'Koliko traje izrada?',
    a: `Personalizovana torbica se izrađuje ${site.productionDays} dana od dogovora. Svaka se niže ručno, perlica po perlica.`,
  },
  {
    q: 'Mogu li da izaberem boju i detalje?',
    a: 'Da. Biraš boju perlica, postavu i da li želiš ručku od perlica ili metalni zlatni lanac.',
  },
  {
    q: 'Kako poručujem?',
    a: 'Pošalji poruku na Instagramu sa imenom modela, ili sastavi svoju torbicu na stranici „Napravi svoju“ i pošalji gotov opis. Dogovorićemo detalje i rok, a zatim kreće izrada.',
  },
  {
    // PROVERI: način slanja i plaćanja.
    q: 'Kako stiže torbica?',
    a: 'Šaljemo na teritoriji Srbije. Način slanja i plaćanja dogovaramo u porukama.',
  },
  {
    // PROVERI: savet za održavanje.
    q: 'Kako da čuvam torbicu?',
    a: 'Čuvaj je u kesici ili kutiji, dalje od vlage i oštrih predmeta, i ne pakuj je preteško. Tako perlice zadržavaju sjaj i oblik.',
  },
];
