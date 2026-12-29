const base = '/assets/project/tembung-adventure/mockups';

export const tembungScreenshots = /** @type {const} */ ([
  ['lobi', 450, 'Lobi Tembung Adventure', 'Tembung Adventure lobby'],
  ['pilih-jagoan', 469, 'Pemilihan lima jagoan', 'Five playable fighters'],
  ['peta-musim-1', 466, 'Peta cerita dan pilihan tingkat kesulitan', 'Story map and difficulty selection'],
  ['peta-musim-2', 458, 'Daftar arena Musim 2 di peta cerita', 'Season 2 arenas on the story map'],
  ['dialog-rizal-sekring', 454, 'Dialog sebelum menghadapi Rizal Sekring', 'Dialogue before facing Rizal Sekring'],
  ['jurus-fatih', 464, 'Jurus angin Fatih di arena Tembung', 'Fatih’s wind ability in the Tembung arena'],
  ['duel-rizal-sekring', 438, 'Duel melawan Rizal Sekring', 'Duel against Rizal Sekring'],
  ['dialog-guntur-kabel', 486, 'Dialog sebelum melawan Guntur Kabel', 'Dialogue before facing Guntur Kabel'],
  ['duel-guntur-kabel', 462, 'Duel melawan Guntur Kabel', 'Duel against Guntur Kabel'],
  ['akhir-duel', 454, 'Adegan setelah Guntur Kabel kalah', 'Scene after Guntur Kabel is defeated'],
]).map(([slug, h, id, en]) => ({
  src: `${base}/${slug}.png`,
  caption: { id, en },
  w: 780,
  h,
}));
