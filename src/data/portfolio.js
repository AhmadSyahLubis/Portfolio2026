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

export const displayImage = (path) => path.replace('/assets/', '/assets/optimized/').replace(/\.png$/, '.webp');

export const displayLogo = (path) => path.replace('/assets/logos/', '/assets/optimized/logos/').replace(/\.png$/, '.webp');

export const projects = [
  {
    number: '01',
    title: 'Zoom Monitor',
    category: 'Meeting operations platform',
    summary: 'Sistem terpusat untuk membuat, menjadwalkan, memantau, dan mencari rekaman meeting dari beberapa akun Zoom.',
    impact: 'Alur pembuatan meeting turun dari 3–4 menit menjadi kurang dari 1 menit.',
    contribution: 'Membangun pemeriksaan ketersediaan lintas akun, jadwal terpusat, recurring meeting, dan dashboard cloud recording.',
    stack: ['Laravel 11', 'Livewire 4', 'Alpine.js', 'Tailwind CSS', 'MySQL'],
    url: 'https://ptpn3.co.id/zoom-monitor',
    screenshots: [
      { src: '/assets/project/zoom-monitor/login page.png', caption: 'Halaman login' },
      { src: '/assets/project/zoom-monitor/dashboard.png', caption: 'Dashboard monitoring' },
      { src: '/assets/project/zoom-monitor/schedule.png', caption: 'Jadwal meeting' },
      { src: '/assets/project/zoom-monitor/search and booking.png', caption: 'Pencarian dan booking' },
      { src: '/assets/project/zoom-monitor/cloud recording.png', caption: 'Cloud recording' },
    ],
  },
  {
    number: '02',
    title: 'Smart Book / BRM QuickAccess',
    category: 'Internal business portal',
    summary: 'Portal satu pintu untuk akses aplikasi internal, memo dinas, dan administrasi pengguna di lingkungan perusahaan.',
    impact: 'Membuat akses ke aplikasi kerja lebih terpusat bagi Regional Management.',
    contribution: 'Mengembangkan dashboard, pengelolaan memo dan aplikasi, serta otorisasi untuk admin dan pengguna.',
    stack: ['Laravel', 'Alpine.js', 'Tailwind CSS', 'PostgreSQL'],
    url: 'https://ptpn3.co.id/smart-book',
    screenshots: [
      { src: '/assets/project/BRM-QuickAccess/dashboard BRM.png', caption: 'Dashboard Smart Book' },
      { src: '/assets/project/BRM-QuickAccess/memo.png', caption: 'Memo dinas' },
      { src: '/assets/project/BRM-QuickAccess/kelola memo (admin).png', caption: 'Kelola memo' },
      { src: '/assets/project/BRM-QuickAccess/kelola aplikasi (admin).png', caption: 'Kelola aplikasi' },
      { src: '/assets/project/BRM-QuickAccess/kelola user (admin).png', caption: 'Kelola pengguna' },
    ],
  },
];

export const zoomWebScreenshots = [
  { src: '/assets/project/zoom-monitor-diskominfo/web/01-login.png', caption: 'Halaman masuk' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/02-dashboard.png', caption: 'Dashboard monitoring akun' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/03-requests.png', caption: 'Validasi pengajuan OPD' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/04-request-form.png', caption: 'Formulir pengajuan rapat' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/05-history.png', caption: 'Riwayat rapat' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/06-accounts.png', caption: 'Akun Zoom instansi' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/07-schedules.png', caption: 'Jadwal rapat' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/08-recordings.png', caption: 'Arsip rekaman' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/09-opd-accounts.png', caption: 'Pengelolaan akun OPD' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/10-health.png', caption: 'Status layanan' },
  { src: '/assets/project/zoom-monitor-diskominfo/web/12-priority-approval.png', caption: 'Validasi rapat prioritas' },
];

export const zoomMobileScreenshots = [
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/01-login.png', caption: 'Halaman masuk Flutter' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/02-dashboard.png', caption: 'Beranda dan status akun' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/03-requests.png', caption: 'Pengajuan rapat' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/08-request-form.png', caption: 'Formulir rapat' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/09-request-participants.png', caption: 'Peserta rapat' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/04-schedules.png', caption: 'Jadwal live' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/07-upcoming.png', caption: 'Jadwal mendatang' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/05-recordings.png', caption: 'Rekaman' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/06-accounts.png', caption: 'Akun Zoom' },
  { src: '/assets/project/zoom-monitor-diskominfo/mobile/10-history.png', caption: 'Riwayat rapat' },
];

export const tourismScreenshots = [
  { src: '/assets/project/sumut-cerdas/home-culture.png', caption: 'Beranda Sumut Cerdas' },
  { src: '/assets/project/sumut-cerdas/destinations.png', caption: 'Daftar destinasi wisata' },
  { src: '/assets/project/sumut-cerdas/destination-bawomataluo.png', caption: 'Detail Desa Bawomataluo' },
  { src: '/assets/project/sumut-cerdas/heritage-maimun.png', caption: 'Detail Istana Maimun' },
  { src: '/assets/project/sumut-cerdas/events.png', caption: 'Kalender kegiatan Sumut' },
];

export const experience = [
  {
    period: 'Jul 2026 \u2014 Sekarang',
    role: 'Backend Developer',
    company: 'Dinas Komunikasi dan Informatika Provinsi Sumatera Utara',
    logo: '/assets/logos/pemprov-sumut.png',
    description: 'Mengembangkan Service Pariwisata SUMUT Cerdas, komponen web, mobile, dan API sistem rapat daring, serta backend absensi KPID/KI dengan validasi lokasi dan verifikasi wajah.',
  },
  {
    period: 'Feb 2025 \u2014 Sekarang',
    role: 'Full Stack Web Developer',
    company: 'WOKA (Work Assistant) \u00B7 Freelance',
    logo: '/assets/logos/woka.png',
    logoVariant: 'wide',
    description: 'Berkolaborasi dari analisis kebutuhan dan perancangan sistem hingga implementasi, deployment, perbaikan, dan pemeliharaan aplikasi web untuk klien.',
  },
  {
    period: 'Des 2025 \u2014 Jun 2026',
    role: 'Programmer Software & IT Support',
    company: 'PT Perkebunan Nusantara IV Regional I \u00B7 MagangHub Batch 3',
    logo: '/assets/logos/palmco.png',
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
  { title: 'Assistant Web Developer', issuer: 'BNSP', image: '/assets/sertif/BNSP Web Development.png', document: '/assets/sertif/BNSP Web Development.pdf' },
  { title: 'MagangHub Batch 3', issuer: 'PTPN IV Regional 1', image: '/assets/sertif/sertif maganghub.png', document: '/assets/sertif/sertif maganghub.pdf' },
  { title: 'Database Course', issuer: 'Multimatics \u00B7 ITS', image: '/assets/sertif/multimatics-database-AhmadSyahLubis.png', document: '/assets/sertif/multimatics-database-AhmadSyahLubis.pdf' },
  { title: 'English Proficiency (TOEFL)', issuer: 'Briton English Education', image: '/assets/sertif/sertif toefl ahmad.png', document: '/assets/sertif/sertif-toefl-landscape.pdf' },
];

