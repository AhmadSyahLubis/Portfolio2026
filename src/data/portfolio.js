export const profile = {
  name: 'Ahmad Syah Lubis',
  role: 'Software Engineer',
  location: 'Medan, Indonesia',
  email: 'ahmadsyahlubis62@gmail.com',
  linkedin: 'https://linkedin.com/in/ahmadsyahlubis',
  github: 'https://github.com/ahmadsyahlubis',
  instagram: 'https://www.instagram.com/ahmadsyah_62/',
  cv: '/assets/Ahmad_Syah_Lubis_CV.pdf',
  cvEn: '/assets/Ahmad_Syah_Lubis_CV_EN.pdf',
};

export const displayImage = (path) => path.replace('/assets/', '/assets/optimized/').replace(/\.(png|jpg)$/, '.webp');

export const displayLogo = (path) => path.replace(/^\/assets\/logos\/(.+)\.png$/, '/assets/optimized/logos/$1.webp');

export const organizations = {
  palmco: {
    id: 'palmco',
    name: 'PT Perkebunan Nusantara IV',
    unit: 'Regional I',
    logo: '/assets/logos/palmco.png',
    logoWidth: 300,
    logoHeight: 300,
    logoVariant: 'palmco',
  },
  diskominfo: {
    id: 'diskominfo',
    name: 'Dinas Komunikasi dan Informatika',
    unit: 'Provinsi Sumatera Utara',
    logo: '/assets/logos/pemprov-sumut.png',
    logoWidth: 240,
    logoHeight: 300,
    logoVariant: 'diskominfo',
  },
  woka: {
    name: 'WOKA',
    unit: 'Work Assistant',
    logo: '/assets/logos/woka-mark.svg',
    logoWidth: 256,
    logoHeight: 256,
  },
};

export const projects = [
  {
    number: '01',
    slug: 'zoom-monitor',
    title: 'Zoom Monitor',
    category: 'Meeting operations platform',
    summary: 'Sistem terpusat untuk membuat, menjadwalkan, memantau, dan mencari rekaman meeting dari beberapa akun Zoom.',
    impact: 'Alur pembuatan meeting turun dari 3–4 menit menjadi kurang dari 1 menit.',
    stack: ['Laravel 11', 'Go', 'Redis', 'Livewire 4', 'Alpine.js', 'Tailwind CSS', 'MySQL', 'Flutter'],
    url: 'https://ptpn3.co.id/zoom-monitor',
    screenshots: [
      { src: '/assets/project/zoom-monitor/login page.png', caption: 'Halaman login', w: 1400, h: 678 },
      { src: '/assets/project/zoom-monitor/dashboard.png', caption: 'Dashboard monitoring', w: 1400, h: 676 },
      { src: '/assets/project/zoom-monitor/schedule.png', caption: 'Jadwal meeting', w: 1400, h: 676 },
      { src: '/assets/project/zoom-monitor/search and booking.png', caption: 'Pencarian dan booking', w: 1400, h: 675 },
      { src: '/assets/project/zoom-monitor/cloud recording.png', caption: 'Cloud recording', w: 1400, h: 675 },
    ],
  },
  {
    number: '02',
    slug: 'smart-book',
    title: 'Smart Book / BRM QuickAccess',
    category: 'Internal business portal',
    summary: 'Portal satu pintu untuk akses aplikasi internal, memo dinas, dan administrasi pengguna di lingkungan perusahaan.',
    impact: 'Membuat akses ke aplikasi kerja lebih terpusat bagi Regional Management.',
    stack: ['Laravel', 'Alpine.js', 'Tailwind CSS', 'PostgreSQL'],
    url: 'https://ptpn3.co.id/smart-book',
    screenshots: [
      { src: '/assets/project/BRM-QuickAccess/dashboard BRM.png', caption: 'Dashboard Smart Book', w: 1400, h: 679 },
      { src: '/assets/project/BRM-QuickAccess/memo.png', caption: 'Memo dinas', w: 1400, h: 678 },
      { src: '/assets/project/BRM-QuickAccess/kelola memo (admin).png', caption: 'Kelola memo', w: 1400, h: 679 },
      { src: '/assets/project/BRM-QuickAccess/kelola aplikasi (admin).png', caption: 'Kelola aplikasi', w: 1400, h: 684 },
      { src: '/assets/project/BRM-QuickAccess/kelola user (admin).png', caption: 'Kelola pengguna', w: 1400, h: 675 },
    ],
  },
];

export const zoomWebScreenshots = [
  { src: '/assets/project/zoom-monitor-diskominfo/web/01-login.png', caption: 'Halaman masuk', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/02-dashboard.png', caption: 'Dashboard monitoring akun', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/03-requests.png', caption: 'Validasi pengajuan OPD', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/04-request-form.png', caption: 'Formulir pengajuan rapat', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/05-history.png', caption: 'Riwayat rapat', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/06-accounts.png', caption: 'Akun Zoom instansi', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/07-schedules.png', caption: 'Jadwal rapat', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/08-recordings.png', caption: 'Arsip rekaman', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/09-opd-accounts.png', caption: 'Pengelolaan akun OPD', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/10-health.png', caption: 'Status layanan', w: 1400, h: 875 },
  { src: '/assets/project/zoom-monitor-diskominfo/web/12-priority-approval.png', caption: 'Validasi rapat prioritas', w: 1280, h: 720 },
];

export const zoomMobileScreenshots = [
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/01-login.png', caption: 'Halaman masuk Flutter', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/02-dashboard.png', caption: 'Beranda dan status akun', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/03-requests.png', caption: 'Pengajuan rapat', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/08-request-form.png', caption: 'Formulir rapat', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/09-request-participants.png', caption: 'Peserta rapat', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/04-schedules.png', caption: 'Jadwal live', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/07-upcoming.png', caption: 'Jadwal mendatang', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/05-recordings.png', caption: 'Rekaman', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/06-accounts.png', caption: 'Akun Zoom', w: 780, h: 1688 },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/10-history.png', caption: 'Riwayat rapat', w: 780, h: 1688 },
];

const tourismCapture = (file, w, h) => ({
  src: `/assets/project/sumut-cerdas/web/chrome/${file}.webp`,
  w,
  h,
});

export const tourismModules = /** @type {const} */ ([
  { id: 'destinations', ...tourismCapture('destinations', 1248, 595) },
  { id: 'heritage', ...tourismCapture('heritage', 1248, 595) },
  { id: 'events', ...tourismCapture('events', 1248, 595) },
]);

export const tourismWebScreenshots = /** @type {const} */ ([
  ['destination-list', 1252, 637, 'Kategori dan daftar Destinasi Wisata', 'Destination categories and listings'],
  ['destination-detail', 1248, 595, 'Detail destinasi Desa Tomok', 'Tomok Village destination details'],
  ['heritage-detail', 1248, 595, 'Detail Cagar Budaya Istana Maimun', 'Maimun Palace heritage details'],
  ['event-calendar', 1252, 631, 'Kalender bulanan dan filter kegiatan', 'Monthly calendar and event filters'],
  ['event-detail', 1248, 595, 'Detail acara PowerBoat F1 Danau Toba', 'Lake Toba F1 PowerBoat event details'],
  ['nearby', 797, 594, 'Jelajahi Terdekat dan jarak rekomendasi', 'Nearby recommendations and distances'],
  ['nearby-map', 1226, 652, 'Peta tempat di sekitar Danau Toba', 'Map of nearby places around Lake Toba'],
  ['hotel', 1152, 593, 'Akomodasi Marianna Resort', 'Marianna Resort accommodation'],
  ['restaurant', 1152, 593, 'Kuliner Damar Toba', 'Damar Toba dining'],
  ['transport', 1152, 593, 'Transportasi di Dermaga Tomok', 'Transport at Tomok Pier'],
  ['saved', 1252, 439, 'Item tersimpan lintas kategori', 'Saved items across categories'],
]).map(([file, w, h, caption, captionEn]) => ({
  ...tourismCapture(file, w, h),
  caption,
  captionEn,
}));

export const tourismCMSScreenshots = [
  { src: '/assets/project/sumut-cerdas/cms/destination-catalog.png', caption: 'Katalog admin dengan kategori, lokasi, jam buka, dan harga tiket', w: 1874, h: 663 },
  { src: '/assets/project/sumut-cerdas/cms/heritage-catalog.png', caption: 'Pengelolaan katalog cagar budaya', w: 1845, h: 679 },
  { src: '/assets/project/sumut-cerdas/cms/event-catalog.png', caption: 'Pengelolaan kalender event', w: 1845, h: 645 },
  { src: '/assets/project/sumut-cerdas/cms/banner-management.png', caption: 'Pengelolaan banner, urutan slider, dan status tayang', w: 1874, h: 680 },
];

export const tembungAdventure = {
  number: '05',
  slug: 'tembung-adventure',
  orgId: 'woka',
  title: 'Tembung Adventure',
  url: 'https://tembungadventure.vercel.app/',
  repository: 'https://github.com/AhmadSyahLubis/Tembung-Adventure',
  stack: ['Next.js', 'TypeScript', 'Phaser 3', 'Flutter', 'Flame', 'Vercel'],
};

export const caseStudies = [
  {
    number: '01',
    slug: 'zoom-monitor',
    orgId: 'palmco',
    title: 'Zoom Monitor',
    period: 'Des 2025 - Jun 2026',
    url: 'https://ptpn3.co.id/zoom-monitor',
    stack: ['Laravel 11', 'Livewire 4', 'Alpine.js', 'Tailwind CSS', 'MySQL'],
    mediaType: 'web',
    fitMode: 'contain-backdrop',
    screenshots: projects[0].screenshots,
  },
  {
    number: '02',
    slug: 'smart-book',
    orgId: 'palmco',
    title: 'Smart Book / BRM QuickAccess',
    period: 'Des 2025 - Jun 2026',
    url: 'https://ptpn3.co.id/smart-book',
    stack: ['Laravel', 'Alpine.js', 'Tailwind CSS', 'PostgreSQL'],
    mediaType: 'web',
    fitMode: 'contain-backdrop',
    screenshots: projects[1].screenshots,
  },
  {
    number: '03',
    slug: 'sumut-cerdas-tourism',
    orgId: 'diskominfo',
    title: 'Service Pariwisata untuk SUMUT Cerdas',
    period: 'Jul 2026 - Sekarang',
    url: 'https://sumutcerdas.web.id/dashboard/pariwisata',
    stack: ['Laravel', 'Redis Geospatial', 'JWT', 'SSO', 'MinIO'],
    mediaType: 'web',
    fitMode: 'none',
    screenshots: tourismWebScreenshots,
  },
  {
    number: '04',
    slug: 'virtual-meeting',
    orgId: 'diskominfo',
    title: 'Sistem Informasi Pengelolaan Virtual Meeting',
    period: 'Jul 2026 - Sekarang',
    stack: ['Go', 'PostgreSQL', 'Redis', 'Zoom API', 'React', 'TypeScript', 'Flutter', 'Riverpod'],
    mediaType: 'dual',
    fitMode: 'cover',
    webScreenshots: zoomWebScreenshots,
    mobileScreenshots: zoomMobileScreenshots,
  },
  tembungAdventure,
];

export const experience = [
  {
    period: 'Jul 2026 - Sekarang',
    role: 'Backend Developer',
    company: 'Dinas Komunikasi dan Informatika Provinsi Sumatera Utara',
    logo: '/assets/logos/pemprov-sumut.png',
    logoWidth: 240,
    logoHeight: 300,
    description: 'Mengembangkan Service Pariwisata SUMUT Cerdas serta antarmuka web, aplikasi mobile, dan API untuk sistem rapat daring pemerintah provinsi.',
  },
  {
    period: 'Feb 2025 - Sekarang',
    role: 'Full Stack Web Developer',
    company: 'WOKA (Work Assistant) · Freelance',
    logo: organizations.woka.logo,
    logoWidth: organizations.woka.logoWidth,
    logoHeight: organizations.woka.logoHeight,
    description: 'Berkolaborasi dari analisis kebutuhan dan perancangan sistem hingga implementasi, deployment, perbaikan, dan pemeliharaan aplikasi web untuk klien.',
  },
  {
    period: 'Des 2025 - Jun 2026',
    role: 'Programmer Software & IT Support',
    company: 'PT Perkebunan Nusantara IV Regional I · MagangHub Batch 3',
    logo: '/assets/logos/palmco.png',
    logoWidth: 300,
    logoHeight: 300,
    description: 'Mendukung pengembangan aplikasi internal, pengujian dan perbaikan fitur, serta troubleshooting perangkat, software, dan jaringan.',
  },
];

export const skillGroups = [
  { label: 'Backend & data', skills: ['Laravel', 'PHP', 'Go (Golang)', 'Express', 'TypeScript', 'REST API', 'MySQL', 'PostgreSQL', 'PostGIS', 'Redis', 'SQL', 'JSON'] },
  { label: 'Frontend web', skills: ['React', 'Astro', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS', 'Livewire', 'Alpine.js', 'Axios', 'Vite'] },
  { label: 'Mobile', skills: ['Flutter', 'Dart', 'Riverpod', 'Integrasi REST API', 'JSON', 'Responsive UI'] },
  { label: 'Engineering practices', skills: ['Docker', 'Git / GitHub', 'UML', 'Wireframing', 'Testing & debugging', 'Deployment', 'Maintenance', 'Laragon'] },
];

export const certifications = [
  { title: 'Assistant Web Developer', issuer: 'BNSP', image: '/assets/sertif/BNSP Web Development.png', width: 700, height: 989, document: '/assets/sertif/BNSP Web Development.pdf' },
  { title: 'MagangHub Batch 3', issuer: 'PTPN IV Regional 1', image: '/assets/sertif/sertif maganghub.png', width: 700, height: 495, document: '/assets/sertif/sertif maganghub.pdf' },
  { title: 'Database Course', issuer: 'Multimatics · ITS', image: '/assets/sertif/multimatics-database-AhmadSyahLubis.png', width: 700, height: 991, document: '/assets/sertif/multimatics-database-AhmadSyahLubis.pdf' },
  { title: 'English Proficiency (TOEFL)', issuer: 'Briton English Education', image: '/assets/sertif/sertif toefl ahmad.png', width: 700, height: 248, document: '/assets/sertif/sertif-toefl-landscape.pdf' },
];
