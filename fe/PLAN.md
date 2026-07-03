# IGRS Clean Code Plan — 8 Fase

---

## FASE 0: Pre-flight — Fix Broken Data

**Masalah**: Semua `coverUrl` di `initial-games.js` salah mapping. Contoh: Resident Evil 4 → `free fire.jpg`, Minecraft → `dragon city.jpg`. Juga `game.genre` field tidak ada di data.

### Action 0a — Validasi coverUrl vs actual files

File tersedia di `public/images/games/` (25 file):
- `free fire.jpg`, `PUBG.jpg`, `SUBWAYSURFERS.jpeg`, `Resident_Evil_4_remake_cover_art.jpg`
- `pubggp1.jpeg`, `dragon city.jpg`, `Terraria Community Forums.jpeg`, `nba2k17.png`
- `cyberpunk.jpeg`, `GENSHIN.jpeg`, `wario.png`, `gtav.jpeg`, `godofwarr.jpeg`
- `P5.png`, `outlast.png`, `pokemongo.jpeg`, `pubggp2.jpeg`
- `Fall Guys - PS4 & PS5 Games _ PlayStation.jpeg`, `fm12.png`
- `fruitninja.jpeg`, `fortnite.png`, `YAKUZALAD.jpeg`, `GTA6 COVERR.jpg`
- `mole.jpg` (unreferenced), `pubg gp 3.jpg` (unreferenced)

Semua 48 game di `INITIAL_GAMES` punya `coverUrl` tapi hampir semuanya salah name-matching. 25 gambar untuk 48 game — banyak game share gambar sama.

### Action 0b — Fix `game.genre` field crash

- `trending-section.jsx:164` → akses `game.genre` → **undefined crash** di RankedCard
- `game-detail-info.jsx:13` → akses `game.genre` → fallback ke `categories`

**Fix**: Tambah field `genre` ke semua entry di `initial-games.js` ATAU buat fungsi `getGenre(game)` di `utils.js`

---

## FASE 1: `constants.js` Overhaul

**Target**: `fe/src/lib/constants.js`

### 1a — Refactor `RATING_DISPLAY`

Hapus Tailwind class strings, ganti dengan semantic tokens:

```js
// SESUDAH
export const RATING_DISPLAY = [
  { rating: 'SU',   label: 'Semua Umur',         badgeFile: '3',  dotColor: 'bg-green-500',  bgColor: 'bg-green-100' },
  { rating: '7+',   label: '7 Tahun ke Atas',     badgeFile: '7',  dotColor: 'bg-blue-500',   bgColor: 'bg-blue-100' },
  { rating: '13+',  label: '13 Tahun ke Atas',    badgeFile: '13', dotColor: 'bg-yellow-600', bgColor: 'bg-yellow-100' },
  { rating: '15+',  label: '15 Tahun ke Atas',    badgeFile: '15', dotColor: 'bg-orange-500',  bgColor: 'bg-orange-100' },
  { rating: '18+',  label: '18 Tahun ke Atas',    badgeFile: '18', dotColor: 'bg-red-600',     bgColor: 'bg-red-100' },
];
```

### 1b — Tambah helper `getRatingBadgePath`

```js
export function getRatingBadgePath(rating) {
  const map = { SU: '3', '7+': '7', '13+': '13', '15+': '15', '18+': '18' };
  return `/images/icons/${map[rating] || rating.replace('+', '')}.png`;
}
```

**Fix bug**: `game.rating.replace('+', '')` untuk 'SU' menghasilkan 'SU' → file `/images/icons/SU.png` tidak ada. Sekarang 'SU' → '3' → `/images/icons/3.png` ✅

### 1c — `STATUS_OPTIONS` → Bahasa Indonesia

```js
export const STATUS_OPTIONS = [
  { label: 'Terbit', value: 'published' },
  { label: 'Konsep', value: 'draft' },
];
```

### 1d — Tambah `PLATFORM_DISPLAY` mapping

```js
export const PLATFORM_DISPLAY = {
  PC:              'PC / Windows',
  PlayStation:     'Console',
  Xbox:            'Console',
  'Nintendo Switch': 'Console',
  Android:         'Android',
  iOS:             'iOS',
};
```

### Files affected

| File | Change |
|------|--------|
| `lib/constants.js` | Edit — refactor RATING_DISPLAY, add helpers |
| `lib/utils.js` | Add `getRatingBadgePath()` |
| `components/shared/rating-badge.jsx` | Update to use new semantic fields |
| `components/shared/game-card.jsx` | Import RATING_DISPLAY → adjust usage |
| `features/home/trending-section.jsx` | Import RATING_DISPLAY → adjust usage |
| `components/overview-content.jsx` | RatingChart uses RATING_DISPLAY → adjust |
| `components/game-management.jsx` | GameFormModal uses RATING_DISPLAY → adjust |

---

## FASE 2: Eliminate Data Duplication

### 2a — `game-sidebar.jsx`

Hapus lokal:
- `RATING_FILTERS` array — ganti dengan import `RATING_DISPLAY` dari constants
- `PLATFORMS` array — ganti dengan import `PLATFORM_LIST`
- `PLATFORM_MAP` const — ganti dengan import `PLATFORM_DISPLAY`

### 2b — `game-detail-descriptors.jsx`

Hapus lokal `DESCRIPTOR_ITEMS` — import `CATEGORIES` dari `constants.js` dan filter 4 item pertama.

### 2c — `about-section.jsx`

Hapus hardcoded `RATING_STATS` — generate dari `RATING_DISPLAY` + `getRatingBadgePath()`.

### 2d — `features/games/game-card.jsx`

Hapus inline `PLATFORM_MAP` — import dari constants.

### 2e — `blog-section.jsx`

Pindahkan `BLOG_THUMBNAILS` ke `home-data.js` sebagai field `thumbnail` di tiap post.

### Files affected

| File | Change |
|------|--------|
| `features/games/game-sidebar.jsx` | Delete local data arrays |
| `features/game-detail/game-detail-descriptors.jsx` | Delete local DESCRIPTOR_ITEMS |
| `features/home/about-section.jsx` | Delete local RATING_STATS |
| `features/games/game-card.jsx` | Delete local PLATFORM_MAP |
| `features/home/blog-section.jsx` | Move thumbnails to home-data |
| `data/home-data.js` | Add thumbnail to BLOG_POSTS |

---

## FASE 3: Konsolidasi Game Card

### 3a — `components/shared/game-card.jsx`

- Pertahankan `FeaturedGameCard` dan `GameListItem`
- Tambah `GridGameCard` (pindahkan dari `features/games/game-card.jsx`)
- Gunakan `CoverImage` untuk semua fallback image
- Hapus duplikasi fallback pattern (sekarang ada 5 tempat beda)

### 3b — `features/games/game-card.jsx` → HAPUS

Update import di `game-grid.jsx`.

### 3c — `trending-section.jsx`

- Hapus internal `FeaturedCard` dan `RankedCard`
- Ganti dengan `FeaturedGameCard` dan `GameListItem` dari shared
- Hapus local `ICON_BG`, `EmptyTrending` jika sudah ada di shared

### Files affected

| File | Change |
|------|--------|
| `components/shared/game-card.jsx` | Add GridGameCard variant |
| `features/games/game-card.jsx` | **DELETE** |
| `features/games/game-grid.jsx` | Update import path |
| `features/home/trending-section.jsx` | Use shared components |

---

## FASE 4: Game Detail — Theme-ify + Dynamic Data

### 4a — Ganti hex colors → Tailwind theme classes

**`game-detail-hero.jsx`**:
| Hex | → Tailwind |
|-----|-----------|
| `#23908B` | `text-primary` / `bg-primary` |
| `#1A1C1E` | `text-card-foreground` |
| `#3F493D` | `text-muted-foreground` |
| `#C4C6CF` | `border-border` |
| `#D9DDE0` | `border-border` |
| `#F4F7F5` | `bg-muted` |
| `bg-gradient-to-br from-[#144f57] to-[#0d2e36]` | `bg-gradient-to-br from-primary/80 to-primary/40` |
| `#FFDAC6`, `#B5ECC6`, `#DCE5E0` | `bg-accent/10`, `bg-primary/10`, `bg-muted` |

**`game-detail-info.jsx`**: Sama seperti di atas + ganti hardcoded data:
- `Harga: Gratis (F2P)` → ambil dari data game (atau fallback)
- `Mode: Online Multiplayer` → hapus atau dari data
- `Ukuran: ~2.5 GB` → hapus atau dari data
- `Play Store` / `App Store` → conditional berdasarkan platform

**`game-detail-descriptors.jsx`**: Sama + ganti `DESCRIPTOR_ITEMS` dengan `CATEGORIES`

**`game-detail-review.jsx`**: Sama + review text dinamis berdasarkan `game.categories`

**`game-detail-gallery.jsx`**: Sama

**`game-detail-age-warning.jsx`**: Sama + terima `game` prop, filter AGE_ROWS sesuai `game.rating`

### 4b — `game-detail.jsx`

- `max-w-[1728px]` → `max-w-7xl`
- `px-4 pt-[76px] sm:px-6 lg:px-[70px] lg:pt-[134px]` → `px-4 md:px-8 pt-20 md:pt-24`
- Hex colors breadcrumb → `text-primary`

### Files affected

| File | Change |
|------|--------|
| `features/game-detail/game-detail-hero.jsx` | Theme-ify colors |
| `features/game-detail/game-detail-info.jsx` | Theme-ify + remove hardcoded data |
| `features/game-detail/game-detail-descriptors.jsx` | Theme-ify + use CATEGORIES |
| `features/game-detail/game-detail-review.jsx` | Theme-ify + dynamic content |
| `features/game-detail/game-detail-gallery.jsx` | Theme-ify |
| `features/game-detail/game-detail-age-warning.jsx` | Theme-ify + dynamic game prop |
| `pages/game-detail.jsx` | max-w-[1728px] → max-w-7xl |

---

## FASE 5: Responsive Breakpoint Alignment

**Policy**: Hanya 2 breakpoint — **default (mobile)** + **`md:` (768px+)**

Home sections yang perlu di-ubah:

| File | `sm:` → | `lg:` → | `xl:` → |
|------|---------|---------|---------|
| `hero-section.jsx` | `md:` | hapus atau `md:` | hapus |
| `trending-section.jsx` | `md:` | `md:` | hapus |
| `about-section.jsx` | `md:` | `md:` | hapus |
| `blog-section.jsx` | `md:` | `md:` | hapus |
| `parental-guide-section.jsx` | `md:` | `md:` | hapus |
| `cta-developer-section.jsx` | `md:` | `md:` | hapus |
| `footer.jsx` | `md:` | n/a | n/a |

**Catatan**: Setiap perubahan harus divalidasi visual. Pastikan layout tidak broken saat transisi mobile → md.

---

## FASE 6: Inline Styles → Tailwind Classes

### 6a — `footer.jsx` (~30 inline styles)

| Inline style | → Tailwind |
|-------------|-----------|
| `style={{ background: 'var(--primary)' }}` | `bg-primary` |
| `style={{ color: 'var(--primary-foreground)' }}` | `text-primary-foreground` |
| `style={{ paddingTop: 52, paddingBottom: 45 }}` | `py-11` (44) atau `pt-13 pb-11` |
| `style={{ fontSize: 15, lineHeight: '22px' }}` | `text-sm leading-relaxed` |
| `style={{ width: 118, height: 42 }}` | `w-[118px] h-[42px]` (atau inline di img) |
| `style={{ borderColor: 'rgba(191,202,186,0.3)' }}` | `border-primary-foreground/30` |

### 6b — `about-section.jsx` (~15 inline styles)

| Inline style | → Tailwind |
|-------------|-----------|
| Gradient `linear-gradient(90deg, #7CD0B7, #61C4A7)` | `bg-gradient-to-r from-[#7CD0B7] to-[#61C4A7] bg-clip-text text-transparent` |
| `style={{ color: 'var(--primary)' }}` | `text-primary` |
| `style={{ color: 'var(--card-foreground)' }}` | `text-card-foreground` |
| `style={{ color: 'var(--muted-foreground)' }}` | `text-muted-foreground` |
| `style={{ borderColor: 'rgba(191,202,186,0.5)' }}` | `border-border/50` |
| Custom borderRadius 48 | `rounded-3xl` atau `rounded-[48px]` |
| Custom boxShadow | `shadow-sm` |
| `style={{ color: 'rgba(53,104,74,0.2)' }}` | `text-primary/20` |

### 6c — `blog-section.jsx` (~20 inline styles)

| Inline style | → Tailwind |
|-------------|-----------|
| Blur background div | `bg-accent/10 blur-[200px]` |
| `style={{ background: 'color-mix(...)', color: 'var(--primary)' }}` | `bg-primary/10 text-primary` |
| `style={{ color: 'var(--card-foreground)' }}` | `text-card-foreground` |
| `style={{ color: 'var(--accent)' }}` | `text-accent` |
| Custom badge styles | `bg-primary/20 text-primary rounded px-3 py-1` |
| `style={{ borderColor: 'rgba(191,202,186,0.3)' }}` | `border-border/50` |
| CTA section shadow | `shadow-md` |

### 6d — `status-page.jsx` (~8 inline styles)

- `#23908B` → `text-primary bg-primary`
- Gradient bar → `bg-gradient-to-r from-primary to-accent`
- Icon container → `bg-primary/10 ring-primary/20`

### 6e — `hero-section.jsx`

- Extract `CheckerPattern`, `DecorCross`, `DecorSquare`, `DecorCircle`, `HeroArtwork`, `HeroSearchForm`, `HeroQuickSearches` → file baru `features/home/hero-decorations.jsx`

### Files affected

| File | Change |
|------|--------|
| `components/layout/footer.jsx` | Inline → Tailwind |
| `features/home/about-section.jsx` | Inline → Tailwind |
| `features/home/blog-section.jsx` | Inline → Tailwind |
| `components/shared/status-page.jsx` | Inline → Tailwind |
| `features/home/hero-section.jsx` | Extract decorations |

---

## FASE 7: Bug Fixes

### 7a — AppContext: Tambah `lastChange`

**`context/app-context.jsx`**:
```js
const [lastChange, setLastChange] = useState(Date.now());

// Panggil di setiap mutasi:
const addGame = useCallback((gameData) => {
  // ... existing logic
  setLastChange(Date.now());
}, [setLastChange, ...]);
```

Export di value object.

### 7b — `dashboard-layout.jsx`: Fix `lastChange`

Sudah di-destructure tapi belum ada di context. Setelah 7a, ini auto-fix.

### 7c — `games.jsx`: Search fungsional

```js
const [searchQuery, setSearchQuery] = useState('');
const [searchParams] = useSearchParams();
const urlQuery = searchParams.get('q') || '';

// Filter:
const filteredGames = useMemo(() => {
  return games.filter(g => {
    if (selectedRating && g.rating !== selectedRating) return false;
    if (!matchPlatform(g.platforms, appliedPlatforms)) return false;
    if (urlQuery && !g.title.toLowerCase().includes(urlQuery.toLowerCase())) return false;
    return true;
  });
}, [games, selectedRating, appliedPlatforms, urlQuery]);

// Search form → update URL
const handleSearch = (e) => {
  e.preventDefault();
  navigate(`/games?q=${encodeURIComponent(searchQuery)}`);
};
```

### 7d — `category-chip.jsx`: Hardcoded → theme

```diff
- bg-[#0d3d47] text-white hover:bg-[#144f57]
+ bg-primary/80 text-primary-foreground hover:bg-primary
```

### 7e — `rating-info.jsx`: `max-w-[1728px]` → `max-w-7xl`

Sama seperti `game-detail.jsx`.

### 7f — `empty-state.jsx`: Konsistenkan styling

Sekarang styling-nya beda dari `EmptyTrending`:

```diff
- border border-border p-12 text-center
+ flex flex-col items-center justify-center py-16 text-center
```

### Files affected

| File | Change |
|------|--------|
| `context/app-context.jsx` | Add lastChange |
| `components/dashboard-layout.jsx` | Fix lastChange usage |
| `pages/games.jsx` | Search fungsional |
| `components/ui/category-chip.jsx` | Hardcoded → theme |
| `pages/rating-info.jsx` | max-w-[1728px] → max-w-7xl |
| `components/shared/empty-state.jsx` | Konsisten styling |

---

## FASE 8: Dead Code & Naming Convention

### 8a — Dead Code Removal

| File | Status | Action |
|------|--------|--------|
| `pages/about.jsx` | Stub render "About" | **HAPUS** atau implementasi halaman tentang |
| `features/home/cta-developer-section.jsx` | Implemented but **not imported** | **Integrasi** ke `home.jsx` (disebut di komentar section 6) |
| `components/shared/platform-tags.jsx:20` | `PlatformTagsInline` never used | **HAPUS** export |

### 8b — Import path konsolidasi

Scan semua file untuk relative paths (`../../components/`) → ganti dengan `@/` alias.

### 8c — Naming convention

| Sekarang | → Seharusnya |
|----------|-------------|
| `pages/konsultasi-adiksi.jsx` | `pages/troubleshoot.jsx` (match route `/troubleshoot`) |

### 8d — Cleanup sisa

Setelah Fase 3 (hapus `features/games/game-card.jsx`), pastikan semua import references sudah di-update.

### Files affected

| File | Change |
|------|--------|
| `pages/about.jsx` | Hapus atau implementasi |
| `features/home/cta-developer-section.jsx` | Integrasi ke home.jsx |
| `features/home/home.jsx` | Import & render CtaDeveloperSection |
| `components/shared/platform-tags.jsx` | Hapus PlatformTagsInline |
| `pages/konsultasi-adiksi.jsx` | Rename → troubleshoot.jsx |
| `App.jsx` | Update route import |
| Multiple files | Relative paths → @/ alias |

---

## SUMMARY FILE COUNT

| Fase | Files Changed | Files Deleted |
|------|:---:|:---:|
| 0 — Pre-flight | 2 | 0 |
| 1 — constants.js overhaul | 6 | 0 |
| 2 — Data duplication | 6 | 0 |
| 3 — Game card consolidation | 4 | 1 |
| 4 — Game detail theme-ify | 7 | 0 |
| 5 — Responsive breakpoints | 7 | 0 |
| 6 — Inline → Tailwind | 5 | 0 |
| 7 — Bug fixes | 6 | 0 |
| 8 — Dead code & naming | 6 | 1 |
| **Total** | **~49** | **2** |
