import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useAppContext } from '@/context/app-context';
import { GameDetailHero } from '@/features/game-detail/game-detail-hero';
import { GameDetailReview } from '@/features/game-detail/game-detail-review';
import { GameDetailAgeWarning } from '@/features/game-detail/game-detail-age-warning';
import { GameDetailInfo } from '@/features/game-detail/game-detail-info';
import { GameDetailDescriptors } from '@/features/game-detail/game-detail-descriptors';
import { GameDetailGallery } from '@/features/game-detail/game-detail-gallery';

export default function GameDetail() {
  const { id } = useParams();
  const { games } = useAppContext();
  const game = games.find((g) => g.id === id);

  if (!game) {
    return (
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-background">
        <Navbar />
        <main className="flex flex-1 items-center justify-center pt-[134px]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-card-foreground">Game tidak ditemukan</h1>
            <Link to="/games" className="mt-4 inline-flex items-center gap-2 text-base text-primary hover:underline">
              <ArrowLeft size={16} /> Kembali ke daftar game
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <Navbar />

      <main id="main-content" role="main" className="flex-1">
        <div className="mx-auto w-full max-w-[1728px] px-4 pt-[76px] sm:px-6 lg:px-[70px] lg:pt-[134px]">
          {/* Breadcrumb */}
          <div className="mb-[41px] flex items-center gap-2">
            <ArrowLeft className="text-primary" size={14} strokeWidth={2} />
            <Link
              to="/games"
              className="text-xl font-bold leading-6 text-primary transition-opacity hover:opacity-80"
            >
              Kembali
            </Link>
          </div>

          {/* Hero Card */}
          <div className="mb-[58px]">
            <GameDetailHero game={game} />
          </div>

          {/* Main Content + Sidebar */}
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-[32px]">
            {/* Left Column */}
            <div className="min-w-0 flex-1 space-y-8">
              <GameDetailReview game={game} />
              <GameDetailAgeWarning />
            </div>

            {/* Right Sidebar */}
            <div className="w-full shrink-0 space-y-6 lg:w-[400px] xl:w-[508px]">
              <GameDetailInfo game={game} />
              <GameDetailDescriptors game={game} />
            </div>
          </div>

          {/* Gallery */}
          <div className="pb-16 pt-[58px]">
            <GameDetailGallery />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
