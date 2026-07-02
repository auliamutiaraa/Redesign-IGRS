import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useAppContext } from '@/context/app-context';
import { GameHero } from '@/features/games/game-hero';
import { GameSidebar } from '@/features/games/game-sidebar';
import { GameGrid } from '@/features/games/game-grid';

export default function Games() {
  const { games } = useAppContext();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <Navbar />

      <main id="main-content" role="main" className="flex-1">
        <div className="mx-auto w-full max-w-[1728px] px-4 pt-[76px] sm:px-6 lg:pt-[163px] lg:px-[80px] pb-16">
          <GameHero />

          <div className="mt-[49px] flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-12 xl:gap-[54px]">
            <GameSidebar />
            <div className="min-h-[400px] min-w-0 flex-1">
              <GameGrid games={games.filter((g) => g.status === 'published').slice(0, 12)} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
