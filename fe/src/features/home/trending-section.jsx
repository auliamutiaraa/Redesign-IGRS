import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ArrowRight, ChevronRight, Gamepad2, TrendingUp } from 'lucide-react';
import { useAppContext } from '@/context/app-context';
import { TRENDING_GAME_IDS, COVER_IMAGES } from '@/data/home-data';
import { RATING_DISPLAY } from '@/lib/constants';
import { RatingBadge } from '@/components/shared/rating-badge';

const ICON_BG = ['#1A1C1E', '#3D2B1F', '#0A2A20', '#2A1A0A'];

export function TrendingSection() {
  const { games } = useAppContext();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const trendingGames = TRENDING_GAME_IDS.map((id) => games.find((g) => g.id === id)).filter(Boolean).slice(0, 5);

  const featuredGame = trendingGames[0] ?? null;
  const listGames = trendingGames.slice(1);

  return (
    <section
      id="trending"
      aria-labelledby="trending-heading"
      className="bg-[#FDF5EA] py-20 lg:py-28"
      ref={ref}
    >
      <div className="mx-auto max-w-[1590px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-end justify-between"
        >
          <div>
            <span className="text-base font-extrabold uppercase tracking-[0.0875em] text-[#076E23]">
              Trending Minggu Ini
            </span>
            <h2 className="mt-2 text-[40px] font-bold leading-[41.6px] text-[#1A1C1E]">Paling Banyak Dicari</h2>
          </div>

          <Link
            to="/games"
            className="inline-flex items-center gap-2 rounded-[12px] bg-[#1A1C1E] px-6 py-3 text-base font-bold leading-[14px] text-white transition hover:bg-[#1A1C1E]/90"
          >
            Lihat semua game
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {trendingGames.length === 0 ? (
          <EmptyTrending />
        ) : (
          <div className="flex flex-col gap-6 lg:flex-row">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full lg:w-[738px] lg:shrink-0"
            >
              {featuredGame && <FeaturedCard game={featuredGame} />}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-1 flex-col gap-4"
            >
              {listGames.map((game, i) => (
                <RankedCard key={game.id} game={game} index={i} iconBg={ICON_BG[i]} isInView={isInView} />
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturedCard({ game }) {
  const coverUrl = COVER_IMAGES[game.title];
  const ratingInfo = RATING_DISPLAY.find((r) => r.rating === game.rating);

  return (
    <Link
      to={`/games/${game.id}`}
      className="group relative block h-full min-h-[568px] overflow-hidden rounded-[32px]"
    >
      {coverUrl ? (
        <img
          src={coverUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#144f57] to-[#0d2e36]">
          <Gamepad2 className="h-16 w-16 text-white/20" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div className="absolute left-6 right-6 top-6 flex items-start justify-between">
        <div className="flex items-center gap-3 rounded-[16px] bg-white/15 p-3 backdrop-blur-[6px]">
          <TrendingUp className="h-5 w-5 text-[#80DB81]" />
          <span className="text-sm font-bold text-white">Top Trending</span>
        </div>
        <div className="flex items-center gap-2 rounded-[16px] bg-white/90 px-4 py-2 shadow-sm">
          {ratingInfo && (
            <>
              <RatingBadge rating={game.rating} size="md" className="border-transparent" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">IGRS</span>
            </>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8">
        <h3 className="mb-3 text-[48px] font-bold leading-[48px] text-white">{game.title}</h3>
        <p className="mb-1 text-sm leading-[20px] text-white/60">{game.platforms?.slice(0, 2).join(' · ')}</p>
        <p className="mb-6 text-sm leading-[20px] text-white/60">{game.description}</p>
        <span className="inline-flex items-center gap-2 text-base font-normal leading-[24px] text-[#80DB81] transition-all duration-300 group-hover:gap-3">
          Lihat selengkapnya
          <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

function RankedCard({ game, index, iconBg, isInView }) {
  const coverUrl = COVER_IMAGES[game.title];
  const isSmallMeta = index >= 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.25 + index * 0.08 }}
    >
      <Link
        to={`/games/${game.id}`}
        className="flex items-center gap-4 rounded-[16px] border border-[rgba(191,202,186,0.3)] bg-white p-6 shadow-[0_1px_2px_0px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
      >
        <div
          className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[12px]"
          style={{ backgroundColor: iconBg }}
        >
          {coverUrl ? (
            <img src={coverUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <Gamepad2 className="h-6 w-6 text-white/40" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xl font-bold leading-[24px] text-[#1A1C1E]">{game.title}</p>
          <p className={`mt-1 leading-[16px] text-[#3F493D] ${isSmallMeta ? 'text-sm' : 'text-[15px]'}`}>
            {game.genre} · {game.platforms?.[0]} · {game.developer}
          </p>
        </div>

        <div className="h-[60px] w-[60px] shrink-0 overflow-hidden rounded-[12px] bg-slate-100">
          {coverUrl ? (
            <img src={coverUrl} alt="" className="h-full w-full object-cover" />
          ) : null}
        </div>
      </Link>
    </motion.div>
  );
}

function EmptyTrending() {
  return (
    <div className="py-16 text-center">
      <Gamepad2 className="mx-auto mb-4 h-12 w-12 text-[#3F493D]" />
      <p className="text-sm text-[#3F493D]">Belum ada data game tersedia.</p>
    </div>
  );
}
