// Osnovni podaci o brendu. Menjaj ovde, sajt se sam ažurira.

export const site = {
  name: 'Handmade Divine',
  plate: 'Divine Bags',
  tagline: 'Ručno rađene torbice od perlica',
  description:
    'Ručno rađene torbice od perlica. Izaberi model iz kolekcije ili napravi svoju, u bojama po tvojoj želji. Izrada personalizovane torbice traje 20–25 dana.',

  instagram: 'handmade_divine',

  // Izrada personalizovane torbice (iz Instagram opisa).
  productionDays: '20–⁠25', // ⁠ = ne lomi red posle crtice

  // Opciono: ako se popune, pojaviće se u kontaktu, futeru i u prozoru za upit.
  // Ostavi prazno ('') da se ne prikazuju.
  email: '',
  // Broj u međunarodnom formatu, bez razmaka i plusa, npr. '381641234567'.
  whatsapp: '',
  viber: '',

  // Google Analytics 4 (nalog „Handmade Divine“, property divinebags.rs).
  // Učitava se tek kad posetilac dozvoli kolačiće. Ostavi prazno ('') da se isključi.
  gaId: 'G-L726VJ5TC8',
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
// Otvara direktno prozor za poruku na Instagramu.
export const instagramDmUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : '';
export const viberUrl = site.viber ? `viber://chat?number=%2B${site.viber}` : '';

export const nav = [
  { href: '/kolekcija/', label: 'Kolekcija' },
  { href: '/napravi-svoju/', label: 'Napravi svoju' },
  { href: '/blog/', label: 'Blog' },
];
