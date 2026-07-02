import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CategoryChip } from '@/components/ui/category-chip';
import { cn } from '@/lib/utils';

const QUICK_SEARCHES = ['Minecraft', 'Mobile Legends', 'Counter Strike', 'PUBG Mobile'];

export function HeroSection() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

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
      className="relative isolate min-h-[820px] overflow-hidden bg-[#7CD1B9] lg:h-[64.64vw] lg:min-h-[940px] lg:max-h-[1117px]"
    >
      <HeroArtwork />
      <HeroDecorations />

      <div className="relative z-20 mx-auto flex h-full max-w-[1728px] items-center px-5 pb-20 pt-28 sm:px-8 lg:px-[69px] lg:pb-[220px] lg:pt-[216px]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex w-full max-w-[735px] flex-col items-start gap-9"
        >
          <span className="inline-flex h-[30px] items-center gap-2 rounded-full border border-[#7C4DFF] bg-[#7C4DFF]/[0.07] px-4 text-sm font-bold leading-none text-[#7C4DFF]">
            <span className="h-2 w-2 rounded-full bg-[#7C4DFF]" />
            Portal Resmi Rating Gim Indonesia
          </span>

          <div className="flex w-full flex-col gap-[30px]">
            <h1 className="max-w-[735px] text-[clamp(3.25rem,8.5vw,4.375rem)] font-extrabold leading-[0.86] tracking-normal text-white">
              Tau <span className="text-[#114F57]">RATING</span> dulu
              <br />
              Baru Seru <span className="text-[#114F57]">GAMING!</span>
            </h1>

            <p className="max-w-[699px] text-lg font-semibold leading-[1.25] text-[#3F493D] sm:text-2xl">
              Kenali game yang tepat untuk anak sesuai rating. Platform terpercaya untuk membantu orang tua memilih
              konten game yang aman dan sesuai usia.
            </p>
          </div>

          <HeroSearchForm
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onSubmit={handleSearch}
          />

          <HeroQuickSearches onQuickSearch={handleQuickSearch} />
        </motion.div>
      </div>
    </section>
  );
}

function HeroArtwork() {
  return (
    <>
      <img
        src="/images/homepage/herosection.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 z-10 w-full bg-[linear-gradient(90deg,#7CD1B9_0%,#7CD1B9_52%,rgba(124,209,185,0.96)_58%,rgba(124,209,185,0)_76%)] lg:w-[76%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-[190px] bg-[linear-gradient(3.08deg,#FFFFFF_29.79%,rgba(255,255,255,0)_97.88%)]"
      />
    </>
  );
}

function HeroSearchForm({ searchQuery, onSearchQueryChange, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className="flex h-16 w-full max-w-[735px] items-center gap-3 rounded-full bg-white p-[9px] shadow-[0_14px_21px_-4px_rgba(0,0,0,0.1),0_6px_9px_-6px_rgba(0,0,0,0.1)] sm:h-20 sm:p-[11px]"
    >
      <input
        type="search"
        id="hero-search-input"
        name="q"
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
        placeholder="Cari Gim : Valorant"
        aria-label="Cari gim berdasarkan nama"
        className="h-full min-w-0 flex-1 rounded-full bg-white px-5 text-lg text-[#111827] outline-none placeholder:text-[#6B7280] focus:ring-2 focus:ring-[#FE7303]/30 sm:px-[34px] sm:text-[25.5px]"
      />
      <button
        type="submit"
        className="flex h-[52px] min-w-[104px] items-center justify-center rounded-full bg-[#FE7303] px-8 text-lg font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e76600] focus:outline-none focus:ring-4 focus:ring-[#FE7303]/30 active:translate-y-0 sm:h-[62px] sm:min-w-[137px] sm:text-[22.7px]"
      >
        Cari
      </button>
    </form>
  );
}

function HeroQuickSearches({ onQuickSearch }) {
  return (
    <div className="flex flex-wrap gap-3" role="group" aria-label="Pencarian populer">
      {QUICK_SEARCHES.map((term) => (
        <CategoryChip
          key={term}
          label={term}
          onClick={() => onQuickSearch(term)}
          className="h-[50px] border border-white/50 bg-[#23908B] px-4 text-base font-semibold text-white shadow-[0_4px_20px_rgba(13,68,41,0.05)] backdrop-blur-[2px] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1b7f7b] focus:ring-[#FE7303]/40 active:translate-y-0"
        />
      ))}
    </div>
  );
}

function HeroDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none overflow-hidden" aria-hidden="true">
      <CheckerPattern className="left-0 top-0 opacity-55" />
      <CheckerPattern className="bottom-16 left-0 opacity-35" />
      <DecorCross className="left-[16%] top-[10%] text-[#7C4DFF]/70" />
      <DecorCross className="bottom-[12%] left-[17%] text-[#7C4DFF]/70" />
      <DecorSquare className="left-[35%] top-[13%] border-[#CC4848]/60" />
      <DecorSquare className="bottom-[28%] left-1/2 border-[#CC4848]/60" />
      <DecorCircle className="bottom-[22%] left-[7%] border-[#7B7B7B]/80" />
    </div>
  );
}

function CheckerPattern({ className }) {
  return (
    <div
      className={cn('absolute h-[180px] w-[300px]', className)}
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(75,189,171,0.72) 30px, transparent 30px), linear-gradient(rgba(75,189,171,0.72) 30px, transparent 30px)',
        backgroundSize: '60px 60px',
        maskImage: 'linear-gradient(90deg, black, transparent)',
      }}
    />
  );
}

function DecorCross({ className }) {
  return (
    <span className={cn('absolute text-7xl font-light leading-none', className)}>
      x
    </span>
  );
}

function DecorSquare({ className }) {
  return <span className={cn('absolute h-[60px] w-[60px] rotate-[-21deg] border-[5px]', className)} />;
}

function DecorCircle({ className }) {
  return <span className={cn('absolute h-[50px] w-[50px] rounded-full border-[5px]', className)} />;
}
