import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Gamepad2, TrendingUp } from 'lucide-react';
import { COVER_IMAGES } from '@/data/home-data';
import { RATING_DISPLAY } from '@/lib/constants';
import { RatingBadge } from '@/components/shared/rating-badge';

export function FeaturedGameCard({ game }) {
  const coverUrl = COVER_IMAGES[game.title];
  const ratingInfo = RATING_DISPLAY.find((r) => r.rating === game.rating);

  return (
    <Link
      to={`/games/${game.id}`}
      className="group block h-full"
      aria-label={`Game featured: ${game.title}`}
    >
      <article className="relative rounded-[48px] overflow-hidden bg-card border border-border
                          h-[460px] lg:h-full min-h-[380px]
                          hover:border-primary/40 hover:shadow-[0_30px_50px_rgba(15,23,42,0.15)] transition-all duration-300">
        {/* Cover Image */}
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover ${game.title}`}
            className="absolute inset-0 w-full h-full object-cover
                       transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#144f57] to-[#0d2e36]
                          flex items-center justify-center">
            <Gamepad2 className="h-16 w-16 text-white/20" />
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              <TrendingUp className="h-3 w-3" />
              Top Trending
            </div>
            <div className="rounded-3xl bg-white/90 px-3 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <RatingBadge rating={game.rating} size="md" className="border-transparent text-slate-950 bg-white/90" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">IGRS</span>
              </div>
            </div>
          </div>

          <h3 className="font-bold text-4xl md:text-[3rem] text-white leading-tight mb-3 line-clamp-2">
            {game.title}
          </h3>
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/70 mb-3">
            {game.platforms?.slice(0, 2).join(' · ')} • {game.developer}
          </p>
          <p className="text-sm text-white/80 max-w-xl leading-relaxed line-clamp-2">
            {game.description}
          </p>
        </div>
      </article>
    </Link>
  );
}

export function GameListItem({ game, index, isInView = true }) {
  const coverUrl = COVER_IMAGES[game.title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.25 + (index || 0) * 0.08 }}
    >
      <Link
        to={`/games/${game.id}`}
        className="group flex items-center gap-4 rounded-[32px] border border-border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
        aria-label={`${game.title}`}
      >
        <div className="relative shrink-0 w-20 h-20 rounded-[28px] overflow-hidden bg-slate-100 border border-border">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={`Cover ${game.title}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-200">
              <Gamepad2 className="h-5 w-5 text-slate-500" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sm text-slate-950 line-clamp-2">
            {game.title}
          </p>
          <p className="text-[11px] text-slate-500 mt-2 line-clamp-1">
            {game.platforms?.slice(0, 2).join(' · ')} • {game.developer}
          </p>
        </div>

        <div className="shrink-0">
          <div className="rounded-3xl bg-slate-100 px-3 py-2">
            <RatingBadge rating={game.rating} size="md" className="border-transparent" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
