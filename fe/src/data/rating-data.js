export const RATING_CATEGORIES = [
  { id: '3', label: 'Age Rating 3+', pillColor: '#23908B' },
  { id: '7', label: 'Age Rating 7+', pillColor: '#23908B' },
  { id: '13', label: 'Age Rating 13+', pillColor: '#0090C6' },
  { id: '15', label: 'Age Rating 15+', pillColor: '#0090C6' },
  { id: '18', label: 'Age Rating 18+', pillColor: '#EC251B' },
  { id: 'rc', label: 'Konten Terlarang', pillColor: '#EC251B', isRC: true },
  { id: 'klasifikasi', label: 'Klasifikasi Konten', pillColor: '#23908B', isOverview: true },
];

export const RATING_CONTENT = {
  '3': {
    title: 'Rating Game 3+',
    classification: 'Klasifikasi: Usia 3 Tahun ke Atas',
    description:
      'Berfokus pada edukasi dan kreativitas. Cocok untuk segala usia dengan konten yang aman dan mendidik.',
    items: [
      'Bebas Kekerasan Dan Bahasa Kasar',
      'Tidak ada konten menakutkan atau judi',
      'Berfokus pada edukasi dan kreativitas',
    ],
  },
  '7': {
    title: 'Rating Game 7+',
    classification: 'Klasifikasi: Usia 7 Tahun ke Atas',
    description:
      'Game dengan rating 7+ cocok untuk anak yang sudah mulai menikmati petualangan dan tantangan ringan. Boleh ada pertarungan bergaya kartun tanpa darah, dunia fantasi, serta kompetisi sehat, namun tetap bebas dari kekerasan realistis, konten seksual, dan bahasa kasar berat.',
    items: [
      'Pertarungan kartun tanpa darah',
      'Dunia fantasi dan kompetisi ringan',
      'Multipemain dengan moderasi orang tua',
    ],
  },
  '13': {
    title: 'Rating Game 13+',
    classification: 'Klasifikasi: Usia 13 Tahun ke Atas',
    description:
      'Game dengan rating 13+ ditujukan untuk remaja awal yang sudah siap dengan konten aksi dan narasi yang sedikit lebih kompleks. Bisa ada tema kriminal ringan dan atmosfer menegangkan, tetapi gore grafis, konten seksual eksplisit, dan glorifikasi narkotika tetap tidak diperbolehkan.',
    items: [
      'Pertarungan fiksi dengan efek ringan',
      'Chat online dengan filter dan moderasi',
      'Tanpa gore grafis atau gacha tersembunyi',
    ],
  },
  '15': {
    title: 'Rating Game 15+',
    classification: 'Klasifikasi: Usia 15 Tahun ke Atas',
    description:
      'Game dengan rating 15+ cocok untuk remaja yang lebih dewasa. Tema perang, trauma, dan kehilangan boleh muncul dalam narasi yang serius, begitu juga bahasa yang lebih kasar serta referensi rokok atau alkohol dalam konteks cerita. Konten seksual eksplisit tetap tidak diperbolehkan.',
    items: [
      'Kekerasan dalam konteks naratif serius',
      'Bebas hasutan SARA dan gore berlebihan',
      'Gore dan horor ekstrem dalam fiksi dewasa',
    ],
  },
  '18': {
    title: 'Rating Game 18+',
    classification: 'Klasifikasi: Usia 18 Tahun ke Atas',
    description:
      'Game dengan rating 18+ khusus untuk orang dewasa. Gore, horor berat, bahasa kasar penuh, dan tema kriminal kompleks dapat muncul dalam game ini. Konten seksual eksplisit, eksploitasi anak, dan konten ilegal tetap dilarang mutlak dalam kondisi apapun.',
    items: [
      'Wajib pembelian dan akses oleh orang dewasa',
      'Horror dan gore ekstrem',
      'Tema perjudian, rokok dan narkotika',
    ],
  },
  'rc': {
    title: 'Konten Terlarang',
    classification: 'Klasifikasi: Dilarang Beredar',
    description:
      'Game dengan kategori ini tidak boleh didistribusikan, dijual, disewakan, diunduh, atau dimainkan di wilayah Indonesia dalam bentuk fisik maupun digital. Ini bukan soal batasan usia, melainkan konten yang melanggar hukum yang berlaku, termasuk pornografi eksplisit, eksploitasi anak, dan hasutan SARA.',
    items: [
      'Dilarang beredar dalam bentuk apapun',
      'Berpotensi melanggar UU ITE dan hukum terkait',
    ],
  },
  'klasifikasi': {
    title: 'Klasifikasi Konten',
    classification: 'Sistem Klasifikasi Usia Game IGRS',
    description:
      'Indonesia Game Rating System (IGRS) mengklasifikasikan game ke dalam 6 kategori berdasarkan kesesuaian konten dengan kelompok usia pemain. Sistem ini membantu orang tua dan pemain dalam memilih game yang tepat dan aman.',
    icons: [
      { label: 'Kekerasan', src: '/images/icons/igrs kekerasan.png' },
      { label: 'Interaksi Daring', src: '/images/icons/igrs kekerasan daring.png' },
      { label: 'Bahasa Kasar', src: '/images/icons/igrs bahasa kasar.png' },
      { label: 'Darah', src: '/images/icons/igrs darah.png' },
      { label: 'Horor', src: '/images/icons/igrs horror.png' },
      { label: 'Perjudian', src: '/images/icons/igrs judi.png' },
      { label: 'Pornografi', src: '/images/icons/igrs porno.png' },
      { label: 'Rokok dan Narkotika', src: '/images/icons/igrs rokok.png' },
    ],
  },
};

export function getRatingBadgeSrc(id) {
  if (id === 'rc') return '/images/icons/igrs-logo rc.svg';
  if (id === 'klasifikasi') return null;
  return `/images/icons/${id}.png`;
}
