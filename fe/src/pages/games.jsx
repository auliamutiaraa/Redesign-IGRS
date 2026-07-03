import { useState, useMemo } from 'react';
import { useAppContext } from '@/context/app-context';
import { GameHero } from '@/features/games/game-hero';
import { GameSidebar, PLATFORMS, PLATFORM_MAP } from '@/features/games/game-sidebar';
import { GameGrid } from '@/features/games/game-grid';

function matchPlatform(gamePlatforms, selectedPlatforms) {
  if (selectedPlatforms.length === 0) return true;
  return selectedPlatforms.some((sp) => {
    const mapped = PLATFORM_MAP[sp];
    if (!mapped) return gamePlatforms.includes(sp);
    if (Array.isArray(mapped)) return mapped.some((p) => gamePlatforms.includes(p));
    return gamePlatforms.includes(mapped);
  });
}

export default function Games() {
  const { games } = useAppContext();

  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [appliedPlatforms, setAppliedPlatforms] = useState([]);

  const togglePlatform = (platform) => {
    setSelectedPlatforms((current) =>
      current.includes(platform)
        ? current.filter((item) => item !== platform)
        : [...current, platform],
    );
  };

  const applyFilter = () => setAppliedPlatforms(selectedPlatforms);
  const resetFilter = () => {
    setSelectedPlatforms([]);
    setAppliedPlatforms([]);
  };

  const filteredGames = useMemo(() => {
    const published = games.filter((g) => g.status === 'published');
    return published.filter((g) => {
      if (selectedRating && g.rating !== selectedRating) return false;
      if (!matchPlatform(g.platforms, appliedPlatforms)) return false;
      return true;
    });
  }, [games, selectedRating, appliedPlatforms]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <main id="main-content" role="main" className="flex-1">
        <div className="mx-auto w-full max-w-[1728px] px-4 pt-[76px] sm:px-6 lg:pt-[134px] lg:px-[105px] pb-16">
          <GameHero />

          <div className="mt-[36px] flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
            <GameSidebar
              selectedRating={selectedRating}
              onRatingChange={setSelectedRating}
              selectedPlatforms={selectedPlatforms}
              onTogglePlatform={togglePlatform}
              onApplyFilter={applyFilter}
              onReset={resetFilter}
            />
            <div className="min-h-[400px] min-w-0 flex-1">
              <GameGrid games={filteredGames} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
