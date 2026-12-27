const base = '/assets/project/tembung-adventure/gameplay';
const previews = '/assets/optimized/project/tembung-adventure/gameplay';

const arenas = [
  ['simpang-beo', 'Simpang Beo'],
  ['lau-dendang', 'Lau Dendang'],
  ['tembung', 'Tembung'],
  ['pajak-gambir', 'Pajak Gambir'],
  ['kualanamu', 'Kualanamu'],
  ['kopdes-merah-putih', 'Kopdes Merah Putih'],
  ['penggilingan-padi', 'Penggilingan Padi'],
  ['bengkel-angkutan', 'Bengkel Angkutan'],
  ['dermaga-sungai', 'Dermaga Sungai'],
  ['gudang-rantai', 'Gudang Rantai'],
].map(([slug, name], index) => ({
  src: `${base}/${slug}.webp`,
  previewSrc: `${previews}/${slug}.webp`,
  caption: `Stage ${index + 1} · ${name}`,
  w: 1440,
  h: 810,
}));

export const tembungSeasons = /** @type {const} */ ([
  { id: 'one', shots: arenas.slice(0, 5) },
  { id: 'two', shots: arenas.slice(5) },
]);
