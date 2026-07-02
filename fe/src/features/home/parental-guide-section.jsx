import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ScrollText } from 'lucide-react';
import { CONTENT_CATEGORIES } from '@/data/home-data';
import { ContentCategoryCard } from '@/components/shared/content-category-card';

const ROW_1 = CONTENT_CATEGORIES.slice(0, 3);
const ROW_2 = CONTENT_CATEGORIES.slice(3, 7);
const ROW_3 = CONTENT_CATEGORIES.slice(7);

export function ParentalGuideSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="panduan" aria-labelledby="panduan-heading" className="relative overflow-hidden bg-white py-16 lg:py-28" ref={ref}>
      <div className="pointer-events-none absolute left-0 right-0 top-0 overflow-hidden" style={{ height: '800px' }}>
        <div className="absolute rounded-full bg-[#86D992] opacity-50" style={{ width: '800px', height: '800px', left: '-600px', top: '129px', filter: 'blur(250px)' }} />
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height: '500px' }}>
        <div className="absolute rounded-full bg-[#91E1FF] opacity-50" style={{ width: '500px', height: '500px', right: '-300px', top: '43px', filter: 'blur(250px)' }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 sm:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex w-full flex-col items-center gap-3 sm:gap-4 px-4 xl:px-16"
          >
            <span className="text-sm font-bold uppercase tracking-[0.07em] text-[var(--primary)] sm:text-base xl:text-lg xl:leading-[20px]">
              Panduan Orang Tua
            </span>
            <h2 className="text-3xl font-extrabold text-[var(--card-foreground)] sm:text-4xl xl:text-[57px] xl:leading-[57px]">Kategori Konten</h2>
            <p className="max-w-2xl text-center text-base leading-[24px] text-[var(--muted-foreground)] sm:text-lg xl:text-xl">
              Pahami kategori konten yang perlu diwaspadai dalam sebuah gim untuk melindungi anak Anda.
            </p>
          </motion.div>

          {/* Row 1 - 3 cards */}
          <div className="hidden w-full gap-6 xl:flex">
            {ROW_1.map((category, i) => (
              <motion.div key={category.id} className="flex-1" initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}>
                <ContentCategoryCard category={category} className="min-h-[240px]" />
              </motion.div>
            ))}
          </div>

          {/* Row 2 - 4 cards */}
          <div className="hidden w-full gap-6 xl:flex">
            {ROW_2.map((category, i) => (
              <motion.div key={category.id} className="flex-1" initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.25 + i * 0.05 }}>
                <ContentCategoryCard category={category} className="min-h-[320px]" />
              </motion.div>
            ))}
          </div>

          {/* Row 3 - 3 cards */}
          <div className="hidden w-full gap-6 xl:flex" style={{ alignItems: 'stretch' }}>
            {ROW_3.map((category, i) => (
              <motion.div key={category.id} className="flex-1" initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}>
                <ContentCategoryCard category={category} className="min-h-[200px]" />
              </motion.div>
            ))}
          </div>

          {/* Mobile/Tablet grid fallback */}
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:hidden">
            {CONTENT_CATEGORIES.map((category, i) => (
              <motion.div key={category.id} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}>
                <ContentCategoryCard category={category} className="min-h-[200px]" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="flex w-full items-start justify-start px-4 xl:items-center xl:px-0"
          >
            <div className="inline-flex items-center gap-3 rounded-[12px] bg-[var(--card-foreground)] px-5 py-2.5 shadow-[0_4px_6px_-4px_rgba(0,0,0,0.1),0_10px_15px_-3px_rgba(0,0,0,0.1)] sm:px-6 sm:py-3">
              <ScrollText className="h-5 w-5 text-[var(--accent)] sm:h-[21px] sm:w-[22px]" />
              <span className="text-sm font-bold text-white sm:text-[15px] sm:leading-[20px]">
                Permenkominfo No. 2 Tahun 2024
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
