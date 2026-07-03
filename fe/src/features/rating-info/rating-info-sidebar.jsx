import { Link } from 'react-router-dom';
import { RATING_CATEGORIES } from '@/data/rating-data';

export function RatingInfoSidebar({ activeId }) {
  return (
    <aside className="w-full shrink-0 lg:w-[280px]">
      <div className="flex flex-col gap-6">
        {RATING_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeId;
          return (
            <Link
              key={cat.id}
              to={cat.id === '3' ? '/rating' : `/rating/${cat.id}`}
              className={`flex items-center rounded-2xl pl-5 pr-3 py-1.5 text-sm transition-all ${
                isActive
                  ? 'bg-primary font-bold text-primary-foreground'
                  : 'bg-card font-normal text-muted-foreground hover:bg-primary hover:text-primary-foreground'
              }`}
            >
              {cat.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
