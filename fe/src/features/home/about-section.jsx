import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useAppContext } from '@/context/app-context';
import { StatisticCard } from '@/components/shared/statistic-card';
import { RATING_DISPLAY, getRatingBadgePath } from '@/lib/constants';

const ABOUT_ITEMS = [
  {
    id: '01',
    title: 'Untuk orang tua',
    description: 'Pilih game yang sesuai usia dan nilai anak Anda dengan mudah.',
  },
  {
    id: '02',
    title: 'Untuk gamer',
    description: 'Ketahui konten game sebelum membeli atau mengunduh.',
  },
  {
    id: '03',
    title: 'Untuk publisher',
    description: 'Daftarkan dan klasifikasikan game Anda sesuai Permenkominfo No. 2/2024.',
  },
];

export function AboutSection() {
  const { games } = useAppContext();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const countByRating = (ratingKey) => {
    const referenceCounts = {
      SU: 3794,
      '7+': 17,
      '13+': 2591,
      '15+': 298,
      '18+': 1486,
    };

    return referenceCounts[ratingKey] ?? games.filter((g) => g.rating === ratingKey).length;
  };

  const ratingStats = RATING_DISPLAY.map((r, i) => ({
    id: `stat-${r.badgeFile}`,
    badge: getRatingBadgePath(r.rating),
    alt: `Rating ${r.rating} IGRS`,
    rating: r.rating,
    label: `Jumlah Gim Dengan\nrating ${r.rating}`,
    ratingKey: r.rating,
  }));

  return (
    <section id="tentang" aria-labelledby="tentang-heading" className="bg-white py-16 lg:py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          id="tentang-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center text-[clamp(2rem,4vw,3.25rem)] font-black leading-tight text-transparent lg:mb-12 bg-gradient-to-r from-secondary to-[#61C4A7] bg-clip-text"
        >
          Tentang IGRS
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-8 rounded-[48px] bg-background border border-border/30 shadow-sm p-6 sm:p-9 lg:mb-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="flex flex-col justify-center">
              <h3 className="mb-4 text-xl font-black leading-snug text-primary sm:text-2xl lg:text-[1.75rem]">
                <span className="text-primary">IGRS</span> atau Klasifikasi Permainan Interaktif Elektronik{' '}
                <span className="text-primary">(KPIE)</span>
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Sistem klasifikasi konten game resmi Indonesia, dikembangkan oleh Kementerian Komunikasi dan Digital RI
                untuk melindungi anak dan mendukung distribusi game yang bertanggung jawab.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:gap-5">
              {ABOUT_ITEMS.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.18 + i * 0.1 }}
                >
                  <NumberedItem item={item} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="grid gap-6 grid-cols-2 sm:gap-8 md:grid-cols-5 justify-items-center"
          role="list"
          aria-label="Statistik jumlah game per kategori rating"
        >
          {ratingStats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: 0.35 + i * 0.07 }}
              role="listitem"
            >
              <StatisticCard
                badge={stat.badge}
                alt={stat.alt}
                count={countByRating(stat.ratingKey)}
                label={stat.label}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function NumberedItem({ item }) {
  return (
    <div className="flex items-start gap-4 border-b border-border/50 py-3 last:border-b-0 sm:gap-6">
      <span className="select-none text-4xl font-black leading-none text-[rgba(53,104,74,0.2)] sm:text-5xl lg:text-6xl" aria-hidden="true">
        {item.id}
      </span>

      <div className="pt-0">
        <h4 className="mb-1 text-base font-bold text-card-foreground sm:text-lg">{item.title}</h4>
        <p className="text-xs leading-relaxed text-muted-foreground/80 sm:text-sm">{item.description}</p>
      </div>
    </div>
  );
}
