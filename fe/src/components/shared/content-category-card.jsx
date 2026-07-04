import { Link } from 'react-router-dom';
import { CARD_STYLE } from '@/data/home-data';

export function ContentCategoryCard({ category, className = '' }) {
  const style = CARD_STYLE[category.overlay] || CARD_STYLE.PSIKOLOGIS;

  return (
    <Link
      to="/rating"
      aria-label={`Kategori konten: ${category.label}`}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-[32px] p-8 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${className}`}
      style={{
        backgroundColor: style.bg,
        border: style.border ? '1px solid color-mix(in srgb, var(--border) 30%, transparent)' : 'none',
      }}
    >
      {category.icon && (
        <img
          src={category.icon}
          alt=""
          className="pointer-events-none absolute bottom-4 right-4 z-0 h-28 w-28 object-contain opacity-30"
        />
      )}

      <div className="relative z-10">
        <span
          className="mb-3 inline-block w-fit rounded-[6px] px-3 py-1 text-xs font-bold uppercase leading-3.75 tracking-[0.0833em]"
          style={{
            backgroundColor: style.overlay,
            color: style.overlayText,
          }}
        >
          {category.overlay}
        </span>

        <h3 className="text-[32px] font-bold leading-8" style={{ color: style.text }}>
          {category.label}
        </h3>
        <p className="mt-3 max-w-60 text-[15px] leading-[22.75px]" style={{ color: style.desc }}>
          {category.description}
        </p>
      </div>
    </Link>
  );
}