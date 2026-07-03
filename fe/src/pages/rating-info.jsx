import { useParams } from 'react-router-dom';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { RatingInfoSidebar } from '@/features/rating-info/rating-info-sidebar';
import { RatingInfoHero } from '@/features/rating-info/rating-info-hero';
import { RATING_CATEGORIES } from '@/data/rating-data';

export default function RatingInfo() {
  const { kategori } = useParams();
  const activeId = kategori && RATING_CATEGORIES.some((c) => c.id === kategori) ? kategori : '3';

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <Navbar />

      <main id="main-content" role="main" className="flex-1">
        <div className="mx-auto w-full max-w-[1728px] px-4 pt-[76px] sm:px-6 lg:px-[70px] lg:pt-[100px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-6 lg:pt-5 lg:pb-16">
            <RatingInfoSidebar activeId={activeId} />
            <div className="min-w-0 flex-1">
              <RatingInfoHero categoryId={activeId} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
