import { motion, useReducedMotion } from 'motion/react';
import { ScrollText } from 'lucide-react';
import { CONTENT_CATEGORIES } from '@/data/home-data';
import { ContentCategoryCard } from '@/components/shared/content-category-card';

const ROW_1 = CONTENT_CATEGORIES.slice(0, 3);
const ROW_2 = CONTENT_CATEGORIES.slice(3, 7);
const ROW_3 = CONTENT_CATEGORIES.slice(7);

export function ParentalGuideSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="panduan" aria-labelledby="panduan-heading" className="relative overflow-hidden bg-white py-16 lg:py-28">
      <div className="pointer-events-none absolute left-0 right-0 top-0 overflow-hidden" style={{ height: '800px' }}>
        <div className="absolute rounded-full bg-[var(--blob-green)] opacity-50" style={{ width: '800px', height: '800px', left: '-600px', top: '129px', filter: 'blur(250px)' }} />
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height: '500px' }}>
        <div className="absolute rounded-full bg-[var(--blob-blue)] opacity-50" style={{ width: '500px', height: '500px', right: '-300px', top: '43px', filter: 'blur(250px)' }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col items-center gap-10 sm:gap-12"
          initial={prefersReducedMotion ? undefined : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="flex w-full flex-col items-center gap-3 sm:gap-4 px-4 xl:px-16"
          >
            <span className="text-sm font-bold uppercase tracking-[0.07em] text-primary sm:text-base xl:text-lg xl:leading-[20px]">
              Panduan Orang Tua
            </span>
            <h2 className="text-3xl font-extrabold text-card-foreground sm:text-4xl xl:text-[57px] xl:leading-[57px]">Kategori Konten</h2>
            <p className="max-w-2xl text-center text-base leading-[24px] text-muted-foreground sm:text-lg xl:text-xl">
              Pahami kategori konten yang perlu diwaspadai dalam sebuah gim untuk melindungi anak Anda.
            </p>
          </motion.div>

          <DesktopRow items={ROW_1} className="min-h-[240px]" />
          <DesktopRow items={ROW_2} className="min-h-[320px]" />
          <DesktopRow items={ROW_3} className="min-h-[200px]" />

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16, scale: 0.98 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:hidden"
          >
            {CONTENT_CATEGORIES.map((category) => (
              <ContentCategoryCard key={category.id} category={category} className="min-h-[200px]" />
            ))}
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16, scale: 0.98 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="flex w-full items-start justify-start px-4 xl:items-center xl:px-0"
          >
            <div className="inline-flex items-center gap-3 rounded-[12px] bg-card-foreground px-5 py-2.5 shadow-[0_4px_6px_-4px_rgba(0,0,0,0.1),0_10px_15px_-3px_rgba(0,0,0,0.1)] sm:px-6 sm:py-3">
              <ScrollText className="h-5 w-5 text-accent sm:h-[21px] sm:w-[22px]" />
              <span className="text-sm font-bold text-white sm:text-[15px] sm:leading-[20px]">
                Permenkominfo No. 2 Tahun 2024
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function DesktopRow({ items, className }) {
  return (
    <motion.div
      variants={{
        visible: { transition: { staggerChildren: 0.05 } },
      }}
      className="hidden w-full gap-6 xl:flex"
    >
      {items.map((category) => (
        <motion.div
          key={category.id}
          className="flex-1"
          variants={{
            hidden: { opacity: 0, y: 16, scale: 0.98 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
          }}
        >
          <ContentCategoryCard category={category} className={className} />
        </motion.div>
      ))}
    </motion.div>
  );
}
