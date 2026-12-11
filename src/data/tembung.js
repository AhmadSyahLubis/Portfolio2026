const elements = {
  fire: { id: 'Api', en: 'Fire' },
  lightning: { id: 'Petir', en: 'Lightning' },
  earth: { id: 'Tanah', en: 'Earth' },
  water: { id: 'Air', en: 'Water' },
  wind: { id: 'Angin', en: 'Wind' },
  echo: { id: 'Gema', en: 'Echo' },
};

export const tembungFighters = [
  {
    id: 'ahmad', name: 'Ahmad', title: 'Mekanik Bara', element: elements.fire,
    skills: ['Tinju Bara', 'Luncur Pijar', 'Sembur Bara'], ultimate: 'Lingkar Bara',
    style: { id: 'Mekanik dari Tembung yang masuk ke jarak dekat dengan serbuan api. Cocok untuk menekan lawan dan mendorong kerumunan.', en: 'A mechanic from Tembung who closes the gap with a fiery rush. His close-range attacks can push back a crowd.' },
  },
  {
    id: 'yoga', name: 'Yoga', title: 'Kilat Batang Kuis', element: elements.lightning,
    skills: ['Sambar Garis', 'Langkah Tegangan', 'Sambar Langit'], ultimate: 'Jaring Kilat',
    style: { id: 'Petarung Batang Kuis yang menyambar dari jauh. Ia bisa berpindah cepat dan membuat satu lawan oleng dengan Sambar Langit.', en: 'A fighter from Batang Kuis who strikes from a distance. He can dash out of reach or stagger a single target with Sambar Langit.' },
  },
  {
    id: 'anggi', name: 'Anggi', title: 'Benteng Gambir', element: elements.earth,
    skills: ['Retak Tanah', 'Teguh', 'Dorong Batu'], ultimate: 'Gempa Gambir',
    style: { id: 'Jagoan Pajak Gambir dengan HP tertinggi. Teguh memulihkan sedikit HP, sementara Dorong Batu membuka ruang di depan.', en: 'Pajak Gambir’s toughest fighter, with the highest health. Teguh restores some health, while Dorong Batu clears space ahead.' },
  },
  {
    id: 'dinda', name: 'Dinda', title: 'Ombak Lau Dendang', element: elements.water,
    skills: ['Arus Datar', 'Tirai Air', 'Pusaran Parit'], ultimate: 'Arus Balik',
    style: { id: 'Jagoan Lau Dendang yang mengatur jarak dengan arus air. Tirai Air memberi perlindungan singkat, lalu Pusaran Parit menarik musuh mendekat.', en: 'A fighter from Lau Dendang who controls distance with water. Tirai Air offers brief protection, and Pusaran Parit pulls enemies closer.' },
  },
  {
    id: 'fatih', name: 'Fatih', title: 'Si Kaki Angin', element: elements.wind,
    skills: ['Hembus Samping', 'Putar Angin', 'Tarik Pusaran'], ultimate: 'Langit Berputar',
    style: { id: 'Jagoan Kualanamu yang paling cepat. Ia bisa mendorong lawan dengan hembusan, menarik mereka kembali, lalu menyambung tendangan putar.', en: 'The fastest fighter, from Kualanamu. He can push enemies away with a gust, pull them back in, and follow up with a spinning kick.' },
  },
];

export const tembungStages = [
  {
    id: 'simpang-beo', name: 'Simpang Beo',
    setting: { id: 'Sore di dekat tugu burung beo. Jalan warga dipalang agar sebuah mobil boks bisa lewat.', en: 'Late afternoon by the myna monument. The road is blocked to let a box truck pass.' },
    boss: { id: 'peluit', name: 'Bang Peluit', title: 'Raja Palang', element: elements.wind, skills: ['Tiupan Peluit', 'Sabet Angin', 'Hembus Simpang'], ultimate: 'Badai Tugu' },
    tactic: { id: 'Penjaga palang yang mendorong jagoan keluar dari jarak serang dengan tiupan angin dan menutup kombonya dengan tendangan putar.', en: 'The gatekeeper uses gusts to push the player out of range and finishes his combo with a spinning kick.' },
  },
  {
    id: 'lau-dendang', name: 'Lau Dendang',
    setting: { id: 'Senja di pintu air. Kanal meluap sampai jembatan warga sulit dilewati.', en: 'Dusk at the floodgate. The canal has risen until the footbridge is hard to cross.' },
    boss: { id: 'rawa', name: 'Si Rawa', title: 'Juru Kunci Kanal', element: elements.water, skills: ['Pusaran Kanal', 'Ombak Jembatan', 'Tarikan Arus'], ultimate: 'Banjir Lau Dendang' },
    tactic: { id: 'Pengendali pintu air yang memperlambat gerakan dengan pusaran dan menarik jagoan kembali ke jangkauan serangnya.', en: 'The floodgate keeper slows movement with a whirlpool and pulls the player back into attack range.' },
  },
  {
    id: 'tembung', name: 'Tembung',
    setting: { id: 'Malam hujan di jalan besar. Lampu toko padam bergantian saat mobil boks melintas di belakang pertokoan.', en: 'A rainy night on the main road. Store lights go out as the truck passes behind the shops.' },
    boss: { id: 'kabel', name: 'Guntur Kabel', title: 'Si Tangan Korslet', element: elements.lightning, skills: ['Sengat Kabel', 'Korslet', 'Petir Tiang'], ultimate: 'Padam Total' },
    tactic: { id: 'Penjaga panel listrik yang menguras meter ultimate dengan sengatan. Ia juga bisa menyambung tinju dan tendangan tinggi.', en: 'The electrical panel guard drains the ultimate meter with shocks and can follow up a punch with a high kick.' },
  },
  {
    id: 'pajak-gambir', name: 'Pajak Gambir',
    setting: { id: 'Pagi di pasar. Peti kosong menghalangi lapak dan pedagang diminta bayar untuk membukanya.', en: 'Morning at the market. Empty crates block the stalls, and traders are charged to get them cleared.' },
    boss: { id: 'peti', name: 'Damar Peti', title: 'Raja Palak Gambir', element: elements.earth, skills: ['Hantam Peti', 'Sikut Lapak', 'Injak Papan'], ultimate: 'Runtuh Pajak' },
    tactic: { id: 'Pemalak pasar yang menghantam keras. Hantam Peti dan Runtuh Pajak masih mengurangi sedikit HP saat ditangkis.', en: 'The market racketeer hits hard. Hantam Peti and Runtuh Pajak still deal chip damage through a guard.' },
  },
  {
    id: 'kualanamu', name: 'Kualanamu',
    setting: { id: 'Menjelang malam di jalan menuju bandara dari arah Batang Kuis. Kiriman speaker akhirnya ditemukan.', en: 'Nightfall on the airport road from Batang Kuis. The missing shipment of speakers is finally found.' },
    boss: { id: 'gema', name: 'Arga Gema', title: 'Juragan Speaker', element: elements.echo, skills: ['Gelombang Gema', 'Dentum Dekat', 'Umpan Balik'], ultimate: 'Gema Pecah' },
    tactic: { id: 'Bos terakhir yang menarik jagoan dengan umpan balik suara. Gelombang gemanya bisa memicu hantaman susulan.', en: 'The final boss pulls the player closer with feedback. His echo waves can trigger a delayed second hit.' },
  },
];

export const tembungImplementation = [
  {
    source: 'src/game/Arena.ts',
    title: { id: 'React dan Phaser', en: 'React and Phaser' },
    text: {
      id: 'React mengatur lobi, menu, dialog, dan HUD. Phaser menggambar arena, sprite, dan efek serangan. Arena mengirim salinan state ke React setiap enam langkah simulasi, atau segera saat pemain menekan pukul atau tendang dan saat ada kejadian seperti kena pukul.',
      en: 'React handles the lobby, menus, dialogue, and HUD. Phaser draws the arena, sprites, and attack effects. The arena sends a state snapshot to React every six simulation steps, with immediate updates for punch and kick inputs and events such as a hit.',
    },
  },
  {
    source: 'src/game/brawl.ts',
    title: { id: 'Simulasi dengan langkah waktu tetap', en: 'Fixed-timestep combat simulation' },
    text: {
      id: 'Simulasi TypeScript berjalan dengan langkah tetap 1/60 detik. Setiap langkah memperbarui posisi, HP, cooldown, dan meter ultimate. Saat pukulan mencapai frame benturan, simulasi memeriksa arah hadap dan jarak lawan untuk menentukan siapa yang kena.',
      en: 'The TypeScript simulation advances in fixed 1/60-second steps. Each step updates position, health, cooldowns, and the ultimate meter. When a strike reaches its impact frame, the simulation checks facing and distance to determine which enemies it hits.',
    },
  },
  {
    source: 'src/game/meleeCombo.test.ts',
    title: { id: 'Antrean input dan timing kombo', en: 'Buffered inputs and combo timing' },
    text: {
      id: 'Input keyboard, gamepad, dan layar sentuh diterjemahkan ke perintah yang sama. Antrean menyimpan pukulan atau tendangan yang ditekan saat animasi masih berjalan. Urutan seperti J–J–K memicu serangan penutup jika masuk dalam jendela kombo. Tes Vitest memeriksa urutan input cepat dan kombo yang kedaluwarsa.',
      en: 'Keyboard, gamepad, and touch inputs map to the same commands. A queue retains punches and kicks entered during the current animation. A sequence such as J–J–K triggers a finisher within the combo window. Vitest covers rapid input sequences and combo expiry.',
    },
  },
  {
    source: 'src/game/abilities.ts',
    title: { id: 'Jurus bos dan pergantian gelombang', en: 'Boss abilities and wave transitions' },
    text: {
      id: 'Konfigurasi jurus bos menetapkan waktu ancang-ancang, bentuk area, jangkauan, dan efek seperti dorongan atau pengurangan meter. Setelah gelombang anak buah selesai, simulasi beralih ke fase dialog. Gelombang berikutnya mulai saat pemain menutup dialog.',
      en: 'Boss ability definitions specify windup, area shape, reach, and effects such as knockback or meter drain. The simulation enters a dialogue phase after each minion wave. Closing the dialogue starts the next wave.',
    },
  },
  {
    source: 'src/game/audio.ts',
    title: { id: 'Musik dan efek suara', en: 'Music and sound effects' },
    text: {
      id: 'Web Audio API menjadwalkan nada musik arena. Efek jurus dibentuk dari osilator dan noise berfilter, dengan profil yang berbeda untuk tiap elemen. Lagu lobi dimuat sebagai MP3 dan diputar setelah interaksi pengguna.',
      en: 'The Web Audio API schedules notes for arena music. Ability sounds use oscillators and filtered noise with a distinct profile for each element. The lobby song loads as an MP3 and starts after user interaction.',
    },
  },
  {
    source: 'next.config.ts',
    title: { id: 'Progres lokal dan deploy statis', en: 'Local progress and static deployment' },
    text: {
      id: 'Browser menyimpan stage yang terbuka per jagoan, tingkat kesulitan, dan preferensi suara di localStorage. Build Next.js menghasilkan file statis di folder out untuk disajikan lewat Vercel.',
      en: 'The browser saves unlocked stages per fighter, difficulty, and sound preferences in localStorage. The Next.js build exports static files to the out directory for hosting on Vercel.',
    },
  },
];

export const tembungShowcase = {
  id: {
    implementationTitle: 'Implementasi teknis',
    featuresTitle: 'Cara bermain dan fitur',
    fightersTitle: 'Lima jagoan yang bisa dipilih',
    stagesTitle: 'Lima stage dan bosnya',
    skills: 'Jurus',
    features: [
      { title: 'Mode cerita', text: 'Ikuti petunjuk dari Simpang Beo sampai Kualanamu. Dialog muncul saat tiba di arena, di sela gelombang, dan sebelum serta sesudah melawan bos. Setiap jagoan punya ending sendiri.' },
      { title: 'Gelombang musuh dan bos', text: 'Setiap stage punya tiga gelombang anak buah dan satu duel bos. Preman mengikuti tema tiap arena, bocil usil bisa mengurangi meter ultimate, dan bos memberi tanda sebelum melepas jurus.' },
      { title: 'Kombo dan jurus elemen', text: 'Gabungkan pukulan dan tendangan untuk Tendang Dorong, Tinju Susulan, atau Sapu Balik. Panduan di arena menandai input yang masuk. Tiap jagoan punya tiga jurus dengan jeda pakai dan satu ultimate yang diisi lewat serangan.' },
      { title: 'Kesulitan dan progres', text: 'Mulai dari Pecundang, Jagoan, atau Pentolan. Abang Abangan Koncet terbuka setelah tamat. HP musuh dan frekuensi jurus bos meningkat di level sulit. Progres disimpan per jagoan dan stage bisa diulang.' },
      { title: 'Kontrol dan layar penuh', text: 'Main dengan keyboard, gamepad, atau tombol sentuh dalam posisi mendatar. Pilihan layar penuh bertahan saat pindah stage. Permainan bisa dijeda dan dijalankan lagi dari arena.' },
      { title: 'Animasi dan audio', text: 'Sprite berganti frame saat berjalan, melompat, menyerang, menangkis, dan tumbang. Lobi memutar Hei, Tembung!, tiap arena punya musik sendiri, dan efek suara jurus mengikuti elemennya.' },
    ],
  },
  en: {
    implementationTitle: 'Technical implementation',
    featuresTitle: 'How the game plays',
    fightersTitle: 'Five playable fighters',
    stagesTitle: 'Five stages and their bosses',
    skills: 'Skills',
    features: [
      { title: 'Story mode', text: 'Follow clues from Simpang Beo to Kualanamu. Dialogue appears on arrival, between waves, and before and after boss fights. Each fighter has their own ending.' },
      { title: 'Enemy waves and bosses', text: 'Each stage has three waves and a boss duel. Crews match their arena, mischievous kids can drain the ultimate meter, and bosses telegraph their abilities.' },
      { title: 'Combos and elemental abilities', text: 'Chain punches and kicks into Tendang Dorong, Tinju Susulan, or Sapu Balik. An arena guide highlights accepted inputs. Each fighter has three cooldown-based skills and one ultimate charged by landing attacks.' },
      { title: 'Difficulty and progress', text: 'Start on Pecundang, Jagoan, or Pentolan. Abang Abangan Koncet unlocks after completing the game. Higher difficulties give enemies more health and make bosses use skills more often. Progress is saved per fighter, and stages can be replayed.' },
      { title: 'Controls and fullscreen', text: 'Play with a keyboard, gamepad, or landscape touch controls. Fullscreen carries over between stages, and play can be paused and resumed in the arena.' },
      { title: 'Animation and audio', text: 'Frame-by-frame sprites cover walking, jumping, striking, guarding, and knockouts. Hei, Tembung! plays in the lobby, each arena has its own track, and ability sounds match their elements.' },
    ],
  },
};
