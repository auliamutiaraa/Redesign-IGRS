export const PLATFORM_LIST = [
  'PC',
  'PlayStation',
  'Xbox',
  'Nintendo Switch',
  'Android',
  'iOS',
]

export const PLATFORM_FILTERS = ['Android', 'iOS', 'PC / Windows', 'Console']

export const PLATFORM_FILTER_MAP = {
  'PC / Windows': 'PC',
  Console: ['PlayStation', 'Xbox', 'Nintendo Switch'],
}

export const PLATFORM_CHIP_MAP = {
  PC: 'PC',
  PlayStation: 'Console',
  Xbox: 'Console',
  'Nintendo Switch': 'Console',
  Android: 'Android',
  iOS: 'iOS',
}

export const CATEGORIES = [
  { label: 'Horor', value: 'Horror', description: 'Konten menakutkan / seram' },
  { label: 'Interaksi Online', value: 'Online Interactions', description: 'Fitur multiplayer / komunitas online' },
  { label: 'Penampilan Karakter', value: 'Character Appearance', description: 'Visual karakter / pakaian provokatif' },
  { label: 'Kekerasan', value: 'Violence', description: 'Adegan kekerasan fisik / verbal' },
  { label: 'Seksualitas / Pornografi', value: 'Sexuality/Pornography', description: 'Konten seksual eksplisit' },
  { label: 'Narkoba', value: 'Drugs', description: 'Penggunaan narkoba / alkohol / rokok' },
  { label: 'Darah', value: 'Blood', description: 'Adegan berdarah / mengerikan' },
  { label: 'Bahasa Kasar', value: 'Language', description: 'Umpatan / kata-kata kasar' },
  { label: 'Perjudian', value: 'Gambling', description: 'Mekanisme taruhan / gacha' },
]

export const DESCRIPTOR_ICONS = {
  Violence: '/images/icons/igrs kekerasan.png',
  'Online Interactions': '/images/icons/igrs kekerasan daring.png',
  Language: '/images/icons/igrs bahasa kasar.png',
  Blood: '/images/icons/igrs darah.png',
  Horror: '/images/icons/igrs horror.png',
  Gambling: '/images/icons/igrs judi.png',
  'Sexuality/Pornography': '/images/icons/igrs porno.png',
  Drugs: '/images/icons/igrs rokok.png',
  'Character Appearance': '/images/icons/igrs-logo lkp pth.svg',
}

export const STATUS_OPTIONS = [
  { label: 'Terbit', value: 'published' },
  { label: 'Konsep', value: 'draft' },
]

export const EMPTY_FORM = {
  title: '',
  developer: '',
  publisher: '',
  platforms: [],
  releaseDate: '',
  rating: '',
  categories: [],
  description: '',
  coverUrl: '',
  status: 'draft',
}

export const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Oldest', value: 'oldest' },
  { label: 'Title A-Z', value: 'title-asc' },
  { label: 'Title Z-A', value: 'title-desc' },
]
