import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronRight, Gamepad2, TrendingUp } from 'lucide-react';
import { RATING_DISPLAY } from '@/data/ratings-data';
import { RatingBadge } from '@/components/shared/rating-badge';
import { Button } from '@/components/ui/button';

const ICON_BG = ['var(--card-foreground)', '#3D2B1F', '#0A2A20', '#2A1A0A'];

export function TrendingSection({ featuredGame, listGames = [] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="trending" aria-labelledby="trending-heading" className="bg-muted py-16 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? undefined : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.0875em] text-[var(--brand-green)] sm:text-sm">
                Trending Minggu Ini
              </span>
              <h2 className="mt-1 text-2xl font-bold text-card-foreground sm:text-3xl lg:text-[40px] lg:leading-[41.6px]">Paling Banyak Dicari</h2>
            </div>

            <Button
              asChild
              size="default"
              className="rounded-[12px] bg-card-foreground px-5 py-2 text-sm font-bold text-white hover:bg-card-foreground/90 sm:px-6 sm:py-3 sm:text-base"
            >
              <Link to="/games" className="inline-flex items-center gap-2">
                Lihat semua game
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          {!featuredGame && listGames.length === 0 ? (
            <EmptyTrending />
          ) : (
            <div className="flex flex-col gap-6 lg:flex-row">
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
                }}
                className="w-full lg:w-[55%] xl:w-[738px] xl:shrink-0"
              >
                {featuredGame && <FeaturedCard game={featuredGame} />}
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
                }}
                className="flex flex-1 flex-col gap-4"
              >
                <motion.div
                  variants={{
                    visible: { transition: { staggerChildren: 0.08 } },
                  }}
                  className="flex flex-col gap-4"
                >
                  {listGames.map((game, i) => (
                    <motion.div
                      key={game.id}
                      variants={{
                        hidden: { opacity: 0, y: 16, scale: 0.98 },
                        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
                      }}
                    >
                      <RankedCard game={game} iconBg={ICON_BG[i]} />
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedCard({ game }) {
  const coverUrl = game.coverUrl;
  const ratingInfo = RATING_DISPLAY.find((r) => r.rating === game.rating);

  return (
    <Link
      to={`/games/${game.id}`}
      className="group relative block h-full min-h-[320px] overflow-hidden rounded-[32px] sm:min-h-[450px] lg:min-h-[520px] xl:min-h-[568px]"
    >
      <div className="absolute inset-0 overflow-hidden">
        {coverUrl ? (
          <motion.img
            src={coverUrl}
            alt=""
            variants={{
              hidden: { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.15 },
              visible: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--deep-teal)] to-[var(--deep-teal)]/80">
            <Gamepad2 className="h-12 w-12 text-white/20 sm:h-16 sm:w-16" />
          </div>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div className="absolute left-4 right-4 top-4 flex items-start justify-between sm:left-6 sm:right-6 sm:top-6">
        <div className="flex items-center gap-2 rounded-[16px] bg-white/15 p-2 backdrop-blur-[6px] sm:p-3">
          <TrendingUp className="h-4 w-4 text-[var(--brand-green)] sm:h-5 sm:w-5" />
          <span className="text-xs font-bold text-white sm:text-sm">Top Trending</span>
        </div>
        <div className="flex items-center gap-2 rounded-[16px] bg-white/90 px-3 py-1.5 shadow-sm sm:px-4 sm:py-2">
          {ratingInfo && (
            <>
              <RatingBadge rating={game.rating} size="md" className="border-transparent" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">IGRS</span>
            </>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
        <h3 className="mb-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl xl:text-[48px] xl:leading-[48px]">{game.title}</h3>
        <p className="mb-1 text-xs leading-[20px] text-white/60 sm:text-sm">{game.platforms?.slice(0, 2).join(' · ')}</p>
        <p className="mb-4 line-clamp-2 text-xs leading-[20px] text-white/60 sm:mb-6 sm:text-sm">{game.description}</p>
        <span className="inline-flex items-center gap-2 text-sm font-normal leading-[24px] text-[var(--brand-green)] transition-all duration-300 group-hover:gap-3 sm:text-base">
          Lihat selengkapnya
          <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
        </span>
      </div>
    </Link>
  );
}

function RankedCard({ game, iconBg }) {
  const coverUrl = game.coverUrl;

  return (
    <Link
      to={`/games/${game.id}`}
      className="flex items-center gap-3 rounded-[16px] border border-border/30 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-6"
    >
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[12px] sm:h-20 sm:w-20"
        style={{ backgroundColor: iconBg }}
      >
        {coverUrl ? (
          <img src={coverUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <Gamepad2 className="h-4 w-4 text-white/40 sm:h-6 sm:w-6" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-base font-bold text-card-foreground sm:text-xl sm:leading-[24px]">{game.title}</p>
        <p className="mt-1 text-xs leading-[16px] text-muted-foreground sm:text-sm">
          {game.genre} · {game.platforms?.[0]} · {game.developer}
        </p>
      </div>

      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[12px] bg-muted sm:h-[60px] sm:w-[60px]">
        {coverUrl ? (
          <img src={coverUrl} alt="" className="h-full w-full object-cover" />
        ) : null}
      </div>
    </Link>
  );
}

function EmptyTrending() {
  return (
    <div className="py-12 text-center sm:py-16">
      <Gamepad2 className="mx-auto mb-4 h-8 w-8 text-muted-foreground sm:h-12 sm:w-12" />
      <p className="text-sm text-muted-foreground">Belum ada data game tersedia.</p>
    </div>
  );
}
