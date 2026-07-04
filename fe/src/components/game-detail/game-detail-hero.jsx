import { Gamepad2 } from 'lucide-react';
import { TAG_STYLES } from '@/data/ratings-data';

export function GameDetailHero({ game }) {
  const coverUrl = game.coverUrl;
  const ratingNum = game.rating?.replace('+', '');
  const tags = game.categories?.slice(0, 3) || [];

  return (
    <div className="rounded-[22px] border border-border bg-card p-[44px] shadow-[0_10px_64px_rgba(0,0,0,0.12)]">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        <div className="h-[160px] w-[160px] shrink-0 overflow-hidden rounded-[16px] sm:h-[192px] sm:w-[192px]">
          {coverUrl ? (
            <img src={coverUrl} alt={game.title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/70 to-[var(--deep-teal)]">
              <Gamepad2 className="h-12 w-12 text-white/20" />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-xl font-medium leading-6 text-muted-foreground">
            {game.publisher || game.developer}
          </span>

          <h1 className="text-xl font-normal leading-6 text-card-foreground">
            {game.title}
          </h1>

          <div className="mt-2 space-y-2">
            <span className="text-xl font-semibold leading-6 text-primary">
              DESKRIPSI GAME
            </span>
            <p className="text-xl font-normal leading-[26px] text-muted-foreground">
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
