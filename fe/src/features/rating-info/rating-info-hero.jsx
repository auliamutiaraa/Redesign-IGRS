import { RATING_CATEGORIES, RATING_CONTENT, getRatingBadgeSrc } from '@/data/rating-data';

function PillBadge({ text }) {
  return (
    <div className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-[6px]"
      style={{
        borderColor: 'rgba(35, 144, 139, 0.2)',
        background: 'rgba(35, 144, 139, 0.1)',
      }}
    >
      <svg width="11.67" height="11.67" viewBox="0 0 12 12" fill="none">
        <circle cx="6" cy="6" r="6" fill="#4CAF50" />
      </svg>
      <span className="text-xs leading-3 font-medium text-[#4CAF50]">{text}</span>
    </div>
  );
}

function ItemList({ items, className }) {
  return (
    <div className={`flex flex-col gap-0 ${className || ''}`}>
      {items.map((item) => (
        <div key={item} className="flex items-center gap-2 py-1.5">
          <div className="h-2 w-2 shrink-0 rounded-full bg-[#23908B]" />
          <span className="text-sm font-semibold text-[#3F493D]">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

export function RatingInfoHero({ categoryId }) {
  const content = RATING_CONTENT[categoryId];
  const badgeSrc = getRatingBadgeSrc(categoryId);

  if (!content) {
    return (
      <div className="flex items-center justify-center rounded-2xl bg-white p-10 shadow-[0_10px_64px_rgba(0,0,0,0.15)]">
        <p className="text-xl text-[#3F493D]">Kategori tidak ditemukan</p>
      </div>
    );
  }

  if (content.icons) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-[0_10px_64px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-4 gap-x-[39px] gap-y-8">
          {content.icons.map((icon) => (
            <div key={icon.label} className="flex flex-col items-center gap-3">
              <div className="flex h-[130px] w-[130px] items-center justify-center rounded-[18px] bg-[#EFF7F3]">
                <img src={icon.src} alt={icon.label} className="h-16 w-16 object-contain" />
              </div>
              <span className="text-xs font-semibold leading-5 text-[#3F493D] text-center">
                {icon.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white shadow-[0_10px_64px_rgba(0,0,0,0.15)]">
      <div className="flex flex-col gap-5 p-8">
        <div className="flex flex-row items-start gap-8">
          {badgeSrc && (
            <div className="flex shrink-0 items-start">
              <img
                src={badgeSrc}
                alt={content.title}
                className="object-contain"
                style={{ width: '156.69px', height: '184px', borderRadius: '17.25px' }}
              />
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <PillBadge text={content.classification} />
            <h1 className="text-2xl font-bold leading-tight text-[#1A1C1E]">
              {content.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#3F493D]">
              {content.description}
            </p>
          </div>
        </div>

        {content.items && content.items.length > 0 && (
          <ItemList items={content.items} className="px-0" />
        )}
      </div>
    </div>
  );
}
