const base = '/assets/project/sumut-cerdas/app';
const previews = '/assets/optimized/project/sumut-cerdas/app';

export const tourismMobileScreenshots = [
  ['beranda', 'Beranda Pariwisata dan kategori eksplorasi', 'Tourism home and exploration categories'],
  ['rekomendasi', 'Rekomendasi wisata dan cagar budaya', 'Tourism and cultural heritage recommendations'],
  ['katalog-destinasi', 'Katalog dan kategori Destinasi Wisata', 'Destination catalog and categories'],
  ['pencarian-destinasi', 'Pencarian destinasi: Desa Tomok', 'Destination search: Tomok Village'],
  ['filter-wilayah', 'Filter destinasi berdasarkan wilayah', 'Filter destinations by region'],
  ['detail-destinasi', 'Detail Pantai Pasir Putih Parbaba', 'Parbaba White Sand Beach details'],
  ['lokasi-destinasi', 'Peta lokasi Pantai Parbaba', 'Parbaba Beach location map'],
  ['katalog-cagar-budaya', 'Katalog dan kategori Cagar Budaya', 'Cultural heritage catalog and categories'],
  ['detail-cagar-budaya', 'Detail dan galeri foto Istana Maimun', 'Maimun Palace details and photo gallery'],
  ['kalender-event', 'Kalender SUMUT dengan penanda tanggal acara', 'SUMUT calendar with event markers'],
  ['detail-event', 'Detail PowerBoat F1 Danau Toba', 'Lake Toba F1 PowerBoat event details'],
  ['item-tersimpan', 'Item tersimpan dari berbagai kategori', 'Saved items across categories'],
  ['jelajahi-terdekat', 'Rekomendasi tempat di sekitar destinasi', 'Nearby recommendations around a destination'],
  ['peta-terdekat', 'Peta tempat terdekat dan filter kategori', 'Nearby map and category filters'],
  ['detail-akomodasi', 'Detail akomodasi Marianna Resort', 'Marianna Resort accommodation details'],
  ['detail-kuliner', 'Detail kuliner The Mario’s Eatery & Cafe', 'The Mario’s Eatery & Cafe details'],
  ['detail-transportasi', 'Detail transportasi Dermaga Tomok', 'Tomok Pier transport details'],
].map(([slug, id, en]) => ({
  src: `${base}/${slug}.webp`,
  previewSrc: `${previews}/${slug}.webp`,
  caption: { id, en },
  w: 1080,
  h: 2400,
}));
