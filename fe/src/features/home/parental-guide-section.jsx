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
    <section id="panduan" aria-labelledby="panduan-heading" className="relative overflow-hidden bg-white py-20 lg:py-28" ref={ref}>
      <div className="pointer-events-none absolute left-0 right-0 top-0 overflow-hidden" style={{ height: '1214px' }}>
        <div className="absolute rounded-full bg-[#86D992] opacity-50" style={{ width: '1189px', height: '1214px', left: '-887px', top: '129px', filter: 'blur(387.8px)' }} />
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height: '618px' }}>
        <div className="absolute rounded-full bg-[#91E1FF] opacity-50" style={{ width: '732px', height: '618px', right: '-500px', top: '43px', filter: 'blur(393.4px)' }} />
      </div>

      <div className="relative z-10 mx-auto max-w-[1590px] px-6 xl:px-[69px]">
        <div className="flex flex-col items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex w-full flex-col items-center gap-4 px-4 xl:px-16"
          >
            <span className="text-lg font-bold leading-[20px] uppercase tracking-[0.07em] text-[#35684A] xl:text-[20px]">
              Panduan Orang Tua
            </span>
            <h2 className="text-4xl font-extrabold leading-[40px] text-[#1A1C1E] xl:text-[57px] xl:leading-[57px]">Kategori Konten</h2>
            <p className="max-w-2xl text-center text-lg leading-[24px] text-[#3F493D] xl:text-xl">
              Pahami kategori konten yang perlu diwaspadai dalam sebuah gim untuk melindungi anak Anda.
            </p>
          </motion.div>

          {/* Row 1 - 3 cards */}
          <div className="hidden w-full gap-6 xl:flex">
            {ROW_1.map((category, i) => (
              <motion.div key={category.id} className="flex-1" initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}>
                <ContentCategoryCard category={category} className="min-h-[280px]" />
              </motion.div>
            ))}
          </div>

          {/* Row 2 - 4 cards */}
          <div className="hidden w-full gap-6 xl:flex">
            {ROW_2.map((category, i) => (
              <motion.div key={category.id} className="flex-1" initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.25 + i * 0.05 }}>
                <ContentCategoryCard category={category} className="min-h-[400px]" />
              </motion.div>
            ))}
          </div>

          {/* Row 3 - 3 cards */}
          <div className="hidden w-full gap-6 xl:flex" style={{ alignItems: 'stretch' }}>
            {ROW_3.map((category, i) => (
              <motion.div key={category.id} className="flex-1" initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}>
                <ContentCategoryCard category={category} className="min-h-[240px]" />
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
            <div className="inline-flex items-center gap-3 rounded-[12px] bg-[#1A1C1E] px-6 py-3 shadow-[0_4px_6px_-4px_rgba(0,0,0,0.1),0_10px_15px_-3px_rgba(0,0,0,0.1)]">
              <ScrollText className="h-[21px] w-[22px] text-[#076E23]" />
              <span className="text-[15px] font-bold leading-[20px] text-white">
                Permenkominfo No. 2 Tahun 2024
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

