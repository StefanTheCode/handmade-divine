// Utisci kupaca. Prepiši ih iz Instagram highlighta "Utisci" (uz dozvolu kupaca).
// Dok je lista prazna, sajt prikazuje samo poziv da se utisci pogledaju na Instagramu.
//
// Primer jednog unosa:
// { text: 'Tekst utiska kupca...', author: 'Ime ili @instagram', model: 'Rosie' },

export type Utisak = { text: string; author: string; model?: string };

export const utisci: Utisak[] = [];
