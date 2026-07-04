import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CategoryChip } from '@/components/ui/category-chip';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { QUICK_SEARCHES } from '@/data/home-data';
import { useReducedMotion } from 'motion/react';

export function HeroSection() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleSearch = useCallback(
    (event) => {
      event.preventDefault();
      const query = searchQuery.trim();
      navigate(query ? `/games?q=${encodeURIComponent(query)}` : '/games');
    },
    [navigate, searchQuery],
  );

  const handleQuickSearch = useCallback(
    (term) => {
      navigate(`/games?q=${encodeURIComponent(term)}`);
    },
    [navigate],
  );

  return (
    <section
      id="hero"
      aria-label="Hero IGRS Landing Page"
      className="relative isolate min-h-screen overflow-hidden bg-secondary sm:min-h-150 lg:min-h-175 xl:min-h-200"
    >
      <HeroArtwork />
      <HeroDecorations />

      <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8 lg:pb-35 lg:pt-35">
        <motion.div
          initial={prefersReducedMotion ? undefined : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
          }}
          className="flex w-full max-w-190 flex-col items-start gap-6 sm:gap-8"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, x: -16, scale: 0.95 },
              visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="inline-flex h-7 items-center gap-2 rounded-full border border-brand-purple bg-[var(--brand-purple)]/8 px-3 text-xs font-bold text-[var(--brand-purple)] backdrop-blur sm:px-4 sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--brand-purple)]" />
            Portal Resmi Rating Gim Indonesia
          </motion.span>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.97 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="flex w-full flex-col gap-4 sm:gap-7.5"
          >
            <h1 className="max-w-190 text-[clamp(2.5rem,7vw,4.6rem)] font-extrabold leading-[0.9] tracking-[-0.02em] text-white">
              Tau <span className="text-popover-foreground">RATING</span> dulu
              <br />
              Baru Seru <span className="text-popover-foreground">GAMING!</span>
            </h1>

            <p className="max-w-175 text-sm font-semibold leading-[1.35] text-muted-foreground sm:text-base md:text-[1.35rem]">
              Kenali game yang tepat untuk anak sesuai rating. Platform terpercaya untuk membantu orang tua memilih
              konten game yang aman dan sesuai usia.
            </p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } },
            }}
            className="w-full max-w-185"
          >
            <HeroSearchForm
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
              onSubmit={handleSearch}
            />
          </motion.div>

          <motion.div
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
            }}
            className="flex flex-wrap gap-2 sm:gap-3"
            role="group"
            aria-label="Pencarian populer"
          >
            {QUICK_SEARCHES.map((term) => (
              <motion.div
                key={term}
                variants={{
                  hidden: { opacity: 0, y: 16, scale: 0.98 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] } },
                }}
              >
                <CategoryChip
                  label={term}
                  onClick={() => handleQuickSearch(term)}
                  className="border border-white/50 bg-primary px-3 py-2 text-sm font-semibold text-white shadow-md backdrop-blur-[2px] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[color-mix(in srgb, var(--primary) 90%, black)] focus:ring-(--ring)/40 active:translate-y-0"
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroArtwork() {
  return (
    <>
      <motion.img
        src="/images/homepage/herosection.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 z-10 w-full bg-[linear-gradient(90deg,var(--secondary)_0%,var(--secondary)_52%,color-mix(in_srgb,var(--secondary)_96%,transparent)_58%,color-mix(in_srgb,var(--secondary)_0%,transparent)_76%)] md:w-[76%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-30 bg-gradient-to-t from-white to-transparent sm:h-40 lg:h-47.5"
      />
    </>
  );
}

function HeroSearchForm({ searchQuery, onSearchQueryChange, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className="flex w-full items-center gap-2 rounded-full bg-white p-2 shadow-lg sm:p-2.25"
    >
      <Input
        type="search"
        id="hero-search-input"
        name="q"
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
        placeholder="Cari Gim : Valorant"
        aria-label="Cari gim berdasarkan nama"
        className="h-12 rounded-full border-none bg-transparent px-4 text-base text-foreground shadow-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-(--ring)/30 sm:h-14 sm:px-8.5 sm:text-xl"
      />
      <Button
        type="submit"
        size="lg"
        className="h-12 shrink-0 rounded-full bg-ring px-5 text-base font-bold text-white hover:bg-[color-mix(in srgb, var(--ring) 90%, black)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-(--ring)/30 sm:h-14 sm:min-w-30 sm:px-8 sm:text-xl"
      >
        Cari
      </Button>
    </form>
  );
}

function HeroDecorations() {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-10 select-none overflow-hidden"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <CheckerPattern className="left-0 top-0 opacity-55" />
      <CheckerPattern className="bottom-16 left-0 opacity-35" />
      <DecorCross className="left-[16%] top-[10%] text-[var(--brand-purple)]/70" />
      <DecorCross className="bottom-[12%] left-[17%] text-[var(--brand-purple)]/70" />
      <DecorSquare className="left-[35%] top-[13%] border-[var(--brand-red)]/60" />
      <DecorSquare className="bottom-[28%] left-1/2 border-[var(--brand-red)]/60" />
      <DecorCircle className="bottom-[22%] left-[7%] border-[var(--brand-gray)]/80" />
    </motion.div>
  );
}

function CheckerPattern({ className }) {
  return (
    <div
      className={cn('absolute h-35 w-50 sm:h-45 sm:w-75', className)}
      style={{
        backgroundImage:
          'linear-gradient(90deg, color-mix(in srgb, var(--secondary) 72%, transparent) 30px, transparent 30px), linear-gradient(color-mix(in srgb, var(--secondary) 72%, transparent) 30px, transparent 30px)',
        backgroundSize: '60px 60px',
        maskImage: 'linear-gradient(90deg, black, transparent)',
      }}
    />
  );
}

function DecorCross({ className }) {
  return <span className={cn('absolute text-5xl font-light leading-none sm:text-7xl', className)}>x</span>;
}

function DecorSquare({ className }) {
  return <span className={cn('absolute h-10 w-10 rotate-[-21deg] border-4 sm:h-15 sm:w-15 sm:border-[5px]', className)} />;
}

function DecorCircle({ className }) {
  return <span className={cn('absolute h-8 w-8 rounded-full border-4 sm:h-12.5 sm:w-12.5 sm:border-[5px]', className)} />;
}
