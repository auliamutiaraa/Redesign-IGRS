import { COVER_IMAGES } from '@/data/home-data';
import { Gamepad2 } from 'lucide-react';

const TAG_STYLES = [
  { bg: '#FFDAC6', text: '#93000A', border: 'rgba(186,26,26,0.1)' },
  { bg: '#B5ECC6', text: '#3A6D4E', border: 'rgba(53,104,74,0.1)' },
  { bg: '#DCE5E0', text: '#404945', border: 'rgba(87,96,93,0.1)' },
];

export function GameDetailHero({ game }) {
  const coverUrl = COVER_IMAGES[game.title];
  const ratingNum = game.rating?.replace('+', '');
  const tags = game.categories?.slice(0, 3) || [];

  return (
    <div className="rounded-[22px] border border-[#C4C6CF] bg-white p-[44px] shadow-[0_10px_64px_rgba(0,0,0,0.12)]">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        <div className="h-[160px] w-[160px] shrink-0 overflow-hidden rounded-[16px] sm:h-[192px] sm:w-[192px]">
          {coverUrl ? (
            <img src={coverUrl} alt={game.title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#144f57] to-[#0d2e36]">
              <Gamepad2 className="h-12 w-12 text-white/20" />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-xl font-medium leading-6 text-[#3F493D]">
            {game.publisher || game.developer}
          </span>

          <h1 className="text-xl font-normal leading-6 text-[#1A1C1E]">
            {game.title}
          </h1>

          <div className="mt-2 space-y-2">
            <span className="text-xl font-semibold leading-6 text-[#23908B]">
              DESKRIPSI GAME
            </span>
            <p className="text-xl font-normal leading-[26px] text-[#3F493D]">
              {game.description}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {tags.map((tag, i) => {
              const style = TAG_STYLES[i % TAG_STYLES.length];
              return (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full px-3 py-1 text-[15px] font-bold leading-4"
                  style={{ backgroundColor: style.bg, color: style.text, border: `1px solid ${style.border}` }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>

        <div className="hidden shrink-0 sm:block">
          <img
            src={`/images/icons/${ratingNum}.png`}
            alt={game.rating}
            className="h-[171px] w-[171px] object-contain"
          />
        </div>
      </div>
    </div>
  );
}
