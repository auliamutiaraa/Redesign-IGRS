import { useRef, useState, useMemo, useCallback, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ArrowLeft, Search } from 'lucide-react';
import { useGames } from '@/hooks/useGames';
import { GameSidebar } from '@/components/games/game-sidebar';
import { PLATFORM_FILTER_MAP } from '@/data/games-data';
import { GameGrid } from '@/components/games/game-grid';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

function matchPlatform(gamePlatforms, selectedPlatforms) {
  if (selectedPlatforms.length === 0) return true;
  return selectedPlatforms.some((sp) => {
    const mapped = PLATFORM_FILTER_MAP[sp];
    if (!mapped) return gamePlatforms.includes(sp);
    if (Array.isArray(mapped)) return mapped.some((p) => gamePlatforms.includes(p));
    return gamePlatforms.includes(mapped);
  });
}

export default function Games() {
  const { data: gamesData } = useGames({});
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(urlQuery);

  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [appliedPlatforms, setAppliedPlatforms] = useState([]);

  const togglePlatform = useCallback((platform) => {
    setSelectedPlatforms((current) =>
      current.includes(platform)
        ? current.filter((item) => item !== platform)
        : [...current, platform],
    );
  }, []);

  const applyFilter = useCallback(() => setAppliedPlatforms(selectedPlatforms), [selectedPlatforms]);
  const resetFilter = useCallback(() => {
    setSelectedPlatforms([]);
    setAppliedPlatforms([]);
  }, []);

  useEffect(() => {
    queueMicrotask(() => setSearchInput(urlQuery));
  }, [urlQuery]);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (q) {
      setSearchParams({ q });
    } else {
      setSearchParams({});
    }
  }, [searchInput, setSearchParams]);

  const filteredGames = useMemo(() => {
    const list = gamesData?.data ?? [];
    const published = list.filter((g) => g.status === 'published');
    return published.filter((g) => {
      if (selectedRating && g.rating !== selectedRating) return false;
      if (!matchPlatform(g.platforms, appliedPlatforms)) return false;
      if (urlQuery && !g.title.toLowerCase().includes(urlQuery.toLowerCase())) return false;
      return true;
    });
  }, [gamesData, selectedRating, appliedPlatforms, urlQuery]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <main id="main-content" role="main" ref={ref} className="flex-1">
        <div className="mx-auto w-full max-w-7xl px-4 pt-20 md:px-8 md:pt-24 pb-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="text-primary" size={20} strokeWidth={2} />
              <Link
                to="/"
                className="text-xl font-bold leading-6 text-primary transition-opacity hover:opacity-80"
              >
                Kembali
              </Link>
            </motion.div>
          </nav>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.05 }}
            aria-labelledby="games-heading"
            className="mb-6"
          >
            <h1 id="games-heading" className="text-3xl font-bold leading-tight text-card-foreground md:text-4xl">
              Cek game
            </h1>
            <p className="mt-2 font-hanken-grotesk text-lg leading-relaxed text-muted-foreground md:text-2xl">
              14.280 game berating resmi IGRS — telusuri berdasarkan rating usia atau platform.
            </p>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <form
              role="search"
              onSubmit={handleSearch}
              className="mx-auto mt-6 flex w-full max-w-3xl items-center rounded-full border border-border bg-white p-1 shadow md:p-2"
            >
              <div className="flex items-center pl-3 md:pl-4">
                <Search className="text-muted-foreground" size={18} strokeWidth={2} />
              </div>
              <Input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari gim, contoh: Subway Surfers..."
                className="flex-1 border-none bg-transparent px-3 py-2 font-hanken-grotesk text-sm text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-0 md:px-4 md:py-3 md:text-base"
              />
              <Button
                type="submit"
                className="ml-2 rounded-full bg-ring px-5 py-2 font-hanken-grotesk text-xs font-bold leading-none text-white hover:opacity-90 md:ml-3 md:px-8 md:py-3 md:text-sm md:leading-[14px]"
              >
                Cari
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-9 flex flex-col gap-5 md:flex-row md:items-start md:gap-8"
          >
            <GameSidebar
              selectedRating={selectedRating}
              onRatingChange={setSelectedRating}
              selectedPlatforms={selectedPlatforms}
              onTogglePlatform={togglePlatform}
              onApplyFilter={applyFilter}
              onReset={resetFilter}
            />
            <section aria-labelledby="game-results-heading" className="min-h-[400px] min-w-0 flex-1">
              <h2 id="game-results-heading" className="sr-only">
                Hasil pencarian game
              </h2>
              <GameGrid games={filteredGames} />
            </section>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
