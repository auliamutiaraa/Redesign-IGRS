// ─────────────────────────────────────────────────
// Data Statis untuk Halaman Homepage
// ─────────────────────────────────────────────────
// Saat integrasi Backend, ganti data ini dengan
// response dari API endpoint yang sesuai.
// ─────────────────────────────────────────────────

/** Artikel Blog & Pengumuman */
export const BLOG_POSTS = [
  {
    id: 'blog-1',
    title: 'Memahami Rating Game untuk Melindungi Anak',
    excerpt:
      'Panduan lengkap bagi orang tua tentang cara membaca dan memahami sistem rating game agar dapat mendampingi anak bermain dengan bijak.',
    category: 'Panduan',
    author: 'Tim IGRS',
    date: '2024-06-15',
    readTime: '5 menit',
    thumbnail: '/images/icons/Gemini_Generated_Image_1ki8ih1ki8ih1ki8.png',
    slug: 'memahami-rating-game',
  },
  {
    id: 'blog-2',
    title: 'Game Edukatif Terbaik untuk Anak Usia 7–13 Tahun',
    excerpt:
      'Rekomendasi game edukatif yang sudah tersertifikasi IGRS dan aman dimainkan oleh anak-anak dalam pengawasan orang tua.',
    category: 'Rekomendasi',
    author: 'Tim IGRS',
    date: '2024-06-10',
    readTime: '4 menit',
    thumbnail: '/images/games/Terraria Community Forums.jpeg',
    slug: 'game-edukatif-anak',
  },
  {
    id: 'blog-3',
    title: 'Dampak Game Kekerasan terhadap Perkembangan Remaja',
    excerpt:
      'Tinjauan ilmiah mengenai pengaruh konten kekerasan dalam game terhadap perkembangan psikologis dan perilaku remaja.',
    category: 'Edukasi',
    author: 'Tim IGRS',
    date: '2024-06-05',
    readTime: '7 menit',
    thumbnail: '/images/games/GENSHIN.jpeg',
    slug: 'dampak-game-kekerasan',
  },
];

/** Kategori Konten (Deskriptor) — Section Panduan Orang Tua */
export const CONTENT_CATEGORIES = [
  {
    id: 'cat-horor',
    label: 'Horor',
    description: 'Konten menakutkan, mengejutkan, atau seram yang dapat memicu kecemasan.',
    overlay: 'PSIKOLOGIS',
    icon: '/images/icons/igrs horror.png',
  },
  {
    id: 'cat-online',
    label: 'Interaksi Daring',
    description: 'Fitur chat atau komunikasi suara real-time dengan pemain lain.',
    overlay: 'SOSIAL',
    icon: '/images/icons/igrs kekerasan daring.png',
  },
  {
    id: 'cat-penampilan',
    label: 'Penampilan Tokoh',
    description: 'Karakter dengan pakaian minim, gerakan, atau visual yang sugestif.',
    overlay: 'VISUAL',
    icon: '/images/icons/igrs-logo lkp pth.svg',
  },
  {
    id: 'cat-bahasa',
    label: 'Bahasa Kasar',
    description: 'Kata-kata tidak sopan, umpatan, atau diskriminasi dalam dialog.',
    overlay: 'VERBAL',
    icon: '/images/icons/igrs bahasa kasar.png',
  },
  {
    id: 'cat-seksualitas',
    label: 'Seksualitas / Pornografi',
    description: 'Aktivitas seksual, ketelanjangan, atau konten dewasa eksplisit.',
    overlay: 'DEWASA',
    icon: '/images/icons/igrs porno.png',
  },
  {
    id: 'cat-simulasi',
    label: 'Simulasi Sosial',
    description: 'Interaksi sosial kompleks yang dapat mempengaruhi perilaku pemain.',
    overlay: 'PERILAKU',
    icon: '/images/icons/igrs-logo lkp pth.svg',
  },
  {
    id: 'cat-zat',
    label: 'Zat Adiktif & Alkohol',
    description: 'Penggambaran rokok, minuman keras, atau penggunaan zat terlarang.',
    overlay: 'SUBSTANSI',
    icon: '/images/icons/igrs rokok.png',
  },
  {
    id: 'cat-judi',
    label: 'Perjudian',
    description: 'Simulasi atau mekanisme perjudian, taruhan, atau gacha.',
    overlay: 'FINANSIAL',
    icon: '/images/icons/igrs judi.png',
  },
  {
    id: 'cat-kekerasan',
    label: 'Kekerasan',
    description: 'Kekerasan fisik, penggunaan senjata, atau pertumpahan darah.',
    overlay: 'FISIK',
    icon: '/images/icons/igrs kekerasan.png',
  },
  {
    id: 'cat-kekerasan-fantasi',
    label: 'Kekerasan Fantasi',
    description: 'Konflik atau pertarungan dalam dunia imajinasi dan fantasi.',
    overlay: 'FANTASI',
    icon: '/images/icons/igrs kekerasan.png',
  },
];

/** IDs game yang muncul di Trending Section */
export const TRENDING_GAME_IDS = [
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'b2c3d4e5-f6a7-8901-bcde-f12345678901',
  'c3d4e5f6-a7b8-9012-cdef-123456789012',
  'd4e5f6a7-b8c9-0123-defa-234567890123',
  'e5f6a7b8-c9d0-1234-efab-345678901234',
];

/** Nav links Navbar */
export const NAV_LINKS = [
  { label: 'Beranda', path: '/' },
  { label: 'Game', path: '/games' },
  { label: 'Informasi Rating', path: '/rating' },
  { label: 'Konsultasi Adiksi', path: '/troubleshoot' },
];

/** Pencarian cepat di Hero Section */
export const QUICK_SEARCHES = ['Minecraft', 'Mobile Legends', 'Counter Strike', 'PUBG Mobile'];

/** About Section — 3 value propositions */
export const ABOUT_ITEMS = [
  {
    id: '01',
    title: 'Untuk orang tua',
    description: 'Pilih game yang sesuai usia dan nilai anak Anda dengan mudah.',
  },
  {
    id: '02',
    title: 'Untuk gamer',
    description: 'Ketahui konten game sebelum membeli atau mengunduh.',
  },
  {
    id: '03',
    title: 'Untuk publisher',
    description: 'Daftarkan dan klasifikasikan game Anda sesuai Permenkominfo No. 2/2024.',
  },
];

/** Fallback counts untuk statistik rating (saat mock/tidak ada data) */
export const REFERENCE_COUNTS = {
  SU: 3794,
  '7+': 17,
  '13+': 2591,
  '15+': 298,
  '18+': 1486,
};

/** Blog Card — Category & Author display styles */
export const CATEGORY_STYLES = {
  Panduan: { bg: '#E8EAF6', text: '#1A365D' },
  Rekomendasi: { bg: '#E6F7EF', text: 'var(--accent)' },
  Edukasi: { bg: '#F3E5F5', text: '#4A148C' },
  Pengumuman: { bg: '#E6F7EF', text: 'var(--accent)' },
};

export const AUTHOR_BADGE_COLORS = {
  'Tim IGRS': 'var(--accent)',
  'Redaksi IGRS': 'var(--accent)',
  'Panel IGRS': '#4A148C',
};

/** Developer CTA — benefit tags */
export const DEVELOPER_TAGS = [
  'Proses online, tanpa tatap muka',
  'Sertifikat digital resmi',
  'Diakui Google Play & App Store',
  'Dukungan tim IGRS',
];

/** Content Category Card — visual theme mapping (keyed by overlay name) */
export const CARD_STYLE = {
  PSIKOLOGIS: { bg: '#2A1A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(239,68,68,0.2)', overlayText: '#F87171' },
  SOSIAL: { bg: '#0A1A2A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(59,130,246,0.2)', overlayText: '#60A5FA' },
  VISUAL: { bg: 'var(--background)', text: 'var(--card-foreground)', desc: 'var(--muted-foreground)', overlay: 'rgba(234,179,8,0.2)', overlayText: '#CA8A04', border: true },
  VERBAL: { bg: 'var(--background)', text: 'var(--card-foreground)', desc: 'var(--muted-foreground)', overlay: 'rgba(234,179,8,0.2)', overlayText: '#CA8A04', border: true },
  DEWASA: { bg: '#1A0A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(239,68,68,0.2)', overlayText: '#F87171' },
  PERILAKU: { bg: '#0A1A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(7,110,35,0.2)', overlayText: 'var(--accent)' },
  SUBSTANSI: { bg: '#1A1A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(249,115,22,0.2)', overlayText: '#FB923C' },
  FINANSIAL: { bg: '#0A0A1A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(59,130,246,0.2)', overlayText: '#60A5FA' },
  FISIK: { bg: 'var(--background)', text: 'var(--card-foreground)', desc: 'var(--muted-foreground)', overlay: '#F3F3F6', overlayText: 'var(--muted-foreground)', border: true },
  FANTASI: { bg: 'var(--background)', text: 'var(--card-foreground)', desc: 'var(--muted-foreground)', overlay: '#F3F3F6', overlayText: 'var(--muted-foreground)', border: true },
};

/** Footer links */
export const FOOTER_LINKS = {
  publisher: [
    { label: 'Daftarkan game', path: '/login' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Panduan pendaftaran', path: '/rating' },
    { label: 'Konsultasi', path: '/troubleshoot' },
  ],
  tentang: [
    { label: 'Tentang IGRS', path: '/#tentang' },
    { label: 'Blog & pengumuman', path: '/blog' },
    { label: 'Dasar hukum', path: '/terms' },
    { label: 'Kontak', path: '/contact' },
  ],
  bottom: [
    { label: 'Kebijakan privasi', path: '/privacy' },
    { label: 'Syarat penggunaan', path: '/terms' },
    { label: 'Aksesibilitas', path: '/accessibility' },
  ],
};

