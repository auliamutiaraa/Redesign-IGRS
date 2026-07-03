import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useAppContext } from '@/context/app-context';
import { StatisticCard } from '@/components/shared/statistic-card';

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

const RATING_STATS = [
  {
    id: 'stat-3',
    badge: '/images/icons/3.png',
    alt: 'Rating 3+ IGRS',
    rating: '3+',
    label: 'Jumlah Gim Dengan\nrating 3+',
    ratingKey: 'SU',
  },
  {
    id: 'stat-7',
    badge: '/images/icons/7.png',
    alt: 'Rating 7+ IGRS',
    rating: '7+',
    label: 'Jumlah Gim Dengan\nrating 7+',
    ratingKey: '7+',
  },
  {
    id: 'stat-13',
    badge: '/images/icons/13.png',
    alt: 'Rating 13+ IGRS',
    rating: '13+',
    label: 'Jumlah Gim Dengan\nrating 13+',
    ratingKey: '13+',
  },
  {
    id: 'stat-15',
    badge: '/images/icons/15.png',
    alt: 'Rating 15+ IGRS',
    rating: '15+',
    label: 'Jumlah Gim Dengan\nrating 15+',
    ratingKey: '15+',
  },
  {
    id: 'stat-18',
    badge: '/images/icons/18.png',
    alt: 'Rating 18+ IGRS',
    rating: '18+',
    label: 'Jumlah Gim Dengan\nrating 18+',
    ratingKey: '18+',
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

  return (
    <section id="tentang" aria-labelledby="tentang-heading" className="bg-white py-16 lg:py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          id="tentang-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center text-[clamp(2rem,4vw,3.25rem)] font-black leading-tight lg:mb-12"
          style={{
            background: 'linear-gradient(90deg, #7CD0B7 0%, #61C4A7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Tentang IGRS
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-8 p-6 sm:p-9 lg:mb-10 lg:p-12"
          style={{
            borderRadius: 48,
            background: 'var(--background)',
            border: '1px solid rgba(191,202,186,0.3)',
            boxShadow: '0px 1px 2px rgba(0,0,0,0.05)'
          }}
        >
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="flex flex-col justify-center">
              <h3 className="mb-4 text-xl font-black leading-snug sm:text-2xl lg:text-[1.75rem]" style={{ color: 'var(--primary)' }}>
                <span style={{ color: 'var(--primary)' }}>IGRS</span> atau Klasifikasi Permainan Interaktif Elektronik{' '}
                <span style={{ color: 'var(--primary)' }}>(KPIE)</span>
              </h3>
              <p className="max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--muted-foreground)' }}>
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
          {RATING_STATS.map((stat, i) => (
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
    <div className="flex items-start gap-4 border-b py-3 last:border-b-0 sm:gap-6" style={{ borderColor: 'rgba(191,202,186,0.5)' }}>
      <span className="select-none text-4xl font-black leading-none sm:text-5xl lg:text-6xl" aria-hidden="true" style={{ color: 'rgba(53,104,74,0.2)' }}>
        {item.id}
      </span>

      <div className="pt-0">
        <h4 className="mb-1 text-base font-bold sm:text-lg" style={{ color: 'var(--card-foreground)' }}>{item.title}</h4>
        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'color-mix(in srgb, var(--muted-foreground) 80%, transparent)' }}>{item.description}</p>
      </div>
    </div>
  );
}
