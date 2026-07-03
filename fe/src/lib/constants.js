export const RATING_OPTIONS = ['SU', '7+', '13+', '15+', '18+']

export const PLATFORM_LIST = [
  'PC',
  'PlayStation',
  'Xbox',
  'Nintendo Switch',
  'Android',
  'iOS',
]

export const CATEGORIES = [
  { label: 'Horor', value: 'Horror', description: 'Konten menakutkan / seram' },
  {
    label: 'Interaksi Online',
    value: 'Online Interactions',
    description: 'Fitur multiplayer / komunitas online',
  },
  {
    label: 'Penampilan Karakter',
    value: 'Character Appearance',
    description: 'Visual karakter / pakaian provokatif',
  },
  { label: 'Kekerasan', value: 'Violence', description: 'Adegan kekerasan fisik / verbal' },
  {
    label: 'Seksualitas / Pornografi',
    value: 'Sexuality/Pornography',
    description: 'Konten seksual eksplisit',
  },
  { label: 'Narkoba', value: 'Drugs', description: 'Penggunaan narkoba / alkohol / rokok' },
  { label: 'Darah', value: 'Blood', description: 'Adegan berdarah / mengerikan' },
  { label: 'Bahasa Kasar', value: 'Language', description: 'Umpatan / kata-kata kasar' },
  { label: 'Perjudian', value: 'Gambling', description: 'Mekanisme taruhan / gacha' },
]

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

export const PLATFORM_DISPLAY = {
  PC: 'PC / Windows',
  PlayStation: 'Console',
  Xbox: 'Console',
  'Nintendo Switch': 'Console',
  Android: 'Android',
  iOS: 'iOS',
}

export const PLATFORM_FILTERS = ['Android', 'iOS', 'PC / Windows', 'Console']

export const PLATFORM_FILTER_MAP = {
  'PC / Windows': 'PC',
  Console: ['PlayStation', 'Xbox', 'Nintendo Switch'],
}

export const STATUS_OPTIONS = [
  { label: 'Terbit', value: 'published' },
  { label: 'Konsep', value: 'draft' },
]

export const GENRE_LIST = [
  'Action-Adventure',
  'Action RPG',
  'Adventure',
  'Battle Royale',
  'Endless Runner',
  'Fighting',
  'First-Person Shooter',
  'Metroidvania',
  'MMORPG',
  'MOBA',
  'Platform',
  'Platformer',
  'Puzzle',
  'Roguelike',
  'RPG',
  'Sandbox',
  'Simulation',
  'Social Deduction',
  'Sports',
  'Strategy',
  'Survival',
  'Survival Horror',
  'Tactical Shooter',
]
