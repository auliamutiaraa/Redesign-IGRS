import { Link } from 'react-router-dom';
import { ChevronRight, Gamepad2 } from 'lucide-react';
import { COVER_IMAGES } from '@/data/home-data';

const PLATFORM_MAP = {
  'PC': 'PC',
  'PlayStation': 'Console',
  'Xbox': 'Console',
  'Nintendo Switch': 'Console',
  'Android': 'Android',
  'iOS': 'iOS',
};

function getPlatformChips(platforms) {
  const mapped = (platforms || []).map((p) => PLATFORM_MAP[p] || p);
  return [...new Set(mapped)].slice(0, 2);
}

/** Single game card for the grid listing (vertical layout suited for 4-per-row) */
export function GameCard({ game }) {
  const coverUrl = COVER_IMAGES[game.title];
  const chips = getPlatformChips(game.platforms);
  const ratingNum = game.rating?.replace('+', '');

  return (
    <Link
      to={`/games/${game.id}`}
      className="group block w-full overflow-hidden rounded-[12px] border border-[#BFCABA] bg-white shadow-[0_4px_20px_rgba(13,68,41,0.05)] transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="relative h-[180px] w-full bg-gray-100 overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={game.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#144f57] to-[#0d2e36]">
            <Gamepad2 className="h-10 w-10 text-white/20" />
          </div>
        )}

        <div className="absolute left-3 top-3 rounded-[4px] bg-[var(--primary)] px-2 py-1">
          <span className="text-[10px] font-bold leading-[15px] text-white">BARU</span>
        </div>

        <div className="absolute right-3 top-3 h-[34px] w-[34px]">
          <img
            src={`/images/icons/${ratingNum}.png`}
            alt={game.rating}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <div className="p-4">
        <h3 className="truncate text-lg font-plus-jakarta-sans font-bold leading-[27px] text-[var(--card-foreground)]">{game.title}</h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-1">
          {chips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center rounded-[4px] border border-[#BFCABA] bg-[#EEEEF0] px-2 py-[2px] font-hanken-grotesk text-[10px] font-bold leading-[15px] text-[var(--muted-foreground)]"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between text-[11px]">
          <span className="text-[#6F7A6C]">{game.developer}</span>
          <span className="inline-flex items-center gap-1 text-[var(--primary)] font-hanken-grotesk font-bold">
            Detail
            <ChevronRight className="h-3 w-3" strokeWidth={2.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}
