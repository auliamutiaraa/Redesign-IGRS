import { useParams } from 'react-router-dom';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { RatingInfoSidebar } from '@/components/rating-info/rating-info-sidebar';
import { RatingInfoHero } from '@/components/rating-info/rating-info-hero';
import { useRatingCategories, useRatingDetail } from '@/hooks/useRating';

export default function RatingInfo() {
  const { kategori } = useParams();
  const { data: categoriesData } = useRatingCategories();
  const categories = categoriesData?.data ?? [];

  const activeId = kategori && categories.some((c) => c.id === kategori) ? kategori : '3';
  const { data: detailData } = useRatingDetail(activeId);
  const content = detailData?.data;
  const badgeSrc = content?.badgeSrc ?? null;

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <Navbar />

      <main id="main-content" role="main" className="flex-1">
        <div className="mx-auto w-full max-w-7xl px-4 pt-20 md:px-8 md:pt-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-6 lg:pt-5 lg:pb-16">
            <RatingInfoSidebar categories={categories} activeId={activeId} />
            <div className="min-w-0 flex-1">
              <RatingInfoHero content={content} badgeSrc={badgeSrc} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
