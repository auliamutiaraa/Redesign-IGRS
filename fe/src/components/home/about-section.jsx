import { motion, useReducedMotion } from 'motion/react';
import { useGames } from '@/hooks/useGames';
import { StatisticCard } from '@/components/shared/statistic-card';
import { RATING_DISPLAY, getRatingBadgePath } from '@/data/ratings-data';
import { ABOUT_ITEMS, REFERENCE_COUNTS } from '@/data/home-data';

export function AboutSection() {
  const { data: gamesData } = useGames({});
  const games = gamesData?.data ?? [];
  const prefersReducedMotion = useReducedMotion();

  const countByRating = (ratingKey) => {
    return REFERENCE_COUNTS[ratingKey] ?? games.filter((g) => g.rating === ratingKey).length;
  };

  const ratingStats = RATING_DISPLAY.map((r) => ({
    id: `stat-${r.badgeFile}`,
    badge: getRatingBadgePath(r.rating),
    alt: `Rating ${r.rating} IGRS`,
    rating: r.rating,
    label: `Jumlah Gim Dengan\nrating ${r.rating}`,
    ratingKey: r.rating,
  }));

  return (
    <section id="tentang" aria-labelledby="tentang-heading" className="bg-white py-16 lg:py-24">
      <motion.div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        initial={prefersReducedMotion ? undefined : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'visible'}
        viewport={{ once: true, margin: '-60px' }}
        variants={{
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        <motion.h2
          id="tentang-heading"
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } },
          }}
          className="mb-10 text-center text-[clamp(2rem,4vw,3.25rem)] font-black leading-tight text-transparent lg:mb-12 bg-gradient-to-r from-secondary to-[var(--accent-teal)] bg-clip-text"
        >
          Tentang IGRS
        </motion.h2>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] } },
          }}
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

            <motion.div
              variants={{
                visible: { transition: { staggerChildren: 0.1 } },
              }}
              className="flex flex-col gap-4 lg:gap-5"
            >
              {ABOUT_ITEMS.map((item) => (
                <motion.div
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
                  }}
                >
                  <NumberedItem item={item} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          variants={{
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="grid gap-6 grid-cols-2 sm:gap-8 md:grid-cols-5 justify-items-center"
          role="list"
          aria-label="Statistik jumlah game per kategori rating"
        >
          {ratingStats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] } },
              }}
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
      </motion.div>
    </section>
  );
}

function NumberedItem({ item }) {
  return (
    <div className="flex items-start gap-4 border-b border-border/50 py-3 last:border-b-0 sm:gap-6">
      <span className="select-none text-4xl font-black leading-none text-[var(--accent-teal)]/20 sm:text-5xl lg:text-6xl" aria-hidden="true">
        {item.id}
      </span>

      <div className="pt-0">
        <h4 className="mb-1 text-base font-bold text-card-foreground sm:text-lg">{item.title}</h4>
        <p className="text-xs leading-relaxed text-muted-foreground/80 sm:text-sm">{item.description}</p>
      </div>
    </div>
  );
}
