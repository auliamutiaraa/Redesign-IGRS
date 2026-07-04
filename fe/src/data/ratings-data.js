export const RATING_OPTIONS = ['SU', '7+', '13+', '15+', '18+']

export const RATING_DISPLAY = [
  { rating: 'SU', label: 'Semua Umur', badgeFile: '3', dotColor: 'bg-green-500', bgColor: 'bg-green-100' },
  { rating: '7+', label: '7 Tahun ke Atas', badgeFile: '7', dotColor: 'bg-blue-500', bgColor: 'bg-blue-100' },
  { rating: '13+', label: '13 Tahun ke Atas', badgeFile: '13', dotColor: 'bg-yellow-600', bgColor: 'bg-yellow-100' },
  { rating: '15+', label: '15 Tahun ke Atas', badgeFile: '15', dotColor: 'bg-orange-500', bgColor: 'bg-orange-100' },
  { rating: '18+', label: '18 Tahun ke Atas', badgeFile: '18', dotColor: 'bg-red-600', bgColor: 'bg-red-100' },
]

export function getRatingBadgePath(rating) {
  const map = { SU: '3', '7+': '7', '13+': '13', '15+': '15', '18+': '18' }
  return `/images/icons/${map[rating] || rating.replace('+', '')}.png`
}

export const RATING_FILTERS = [
  { value: 'SU', label: '3+ Semua usia', dotClass: 'bg-green-500' },
  { value: '7+', label: '7+ tahun ke atas', dotClass: 'bg-blue-500' },
  { value: '13+', label: '13+ tahun ke atas', dotClass: 'bg-yellow-600' },
  { value: '15+', label: '15+ tahun ke atas', dotClass: 'bg-orange-500' },
  { value: '18+', label: '18+ Dewasa saja', dotClass: 'bg-red-600' },
]

export const TAG_STYLES = [
  { bg: '#FFDAC6', text: '#93000A', border: 'rgba(186,26,26,0.1)' },
  { bg: '#B5ECC6', text: '#3A6D4E', border: 'rgba(53,104,74,0.1)' },
  { bg: '#DCE5E0', text: '#404945', border: 'rgba(87,96,93,0.1)' },
]

export const AGE_ROWS = [
  { label: '3+', bg: '#FFDAD6', text: '#93000A', description: 'Di bawah 13 tahun - Tidak direkomendasikan.', descWeight: 500, descColor: '#1A1C1E', badge: 'TIDAK SESUAI', badgeBg: '#BA1A1A', badgeText: '#fff' },
  { label: '7+', bg: '#B5ECC6', text: '#3A6D4E', description: '7-14 tahun - Butuh pendampingan orang tua.', descWeight: 500, descColor: '#1A1C1E', badge: 'PERLU PANTAUAN', badgeBg: '#B8EFC9', badgeText: '#1C5034' },
  { label: '15+', bg: '#23908B', text: '#fff', description: '15 tahun ke atas - Sesuai rating IGRS.', descWeight: 700, descColor: '#23908B', badge: 'SESUAI USIA', badgeBg: '#23908B', badgeText: '#fff' },
]

export const RATING_CATEGORIES = [
  { id: '3', label: 'Age Rating 3+', pillColor: '#23908B' },
  { id: '7', label: 'Age Rating 7+', pillColor: '#23908B' },
  { id: '13', label: 'Age Rating 13+', pillColor: '#0090C6' },
  { id: '15', label: 'Age Rating 15+', pillColor: '#0090C6' },
  { id: '18', label: 'Age Rating 18+', pillColor: '#EC251B' },
  { id: 'rc', label: 'Konten Terlarang', pillColor: '#EC251B', isRC: true },
  { id: 'klasifikasi', label: 'Klasifikasi Konten', pillColor: '#23908B', isOverview: true },
]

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
}

export function getRatingBadgeSrc(id) {
  if (id === 'rc') return '/images/icons/igrs-logo rc.svg';
  if (id === 'klasifikasi') return null;
  return `/images/icons/${id}.png`;
}
