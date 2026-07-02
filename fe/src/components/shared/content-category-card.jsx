import { Link } from 'react-router-dom';

const CARD_STYLE = {
  PSIKOLOGIS: { bg: '#2A1A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(239,68,68,0.2)', overlayText: '#F87171' },
  SOSIAL: { bg: '#0A1A2A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(59,130,246,0.2)', overlayText: '#60A5FA' },
  VISUAL: { bg: '#FDF8F1', text: '#1A1C1E', desc: '#3F493D', overlay: 'rgba(234,179,8,0.2)', overlayText: '#CA8A04', border: true },
  VERBAL: { bg: '#FDF8F1', text: '#1A1C1E', desc: '#3F493D', overlay: 'rgba(234,179,8,0.2)', overlayText: '#CA8A04', border: true },
  DEWASA: { bg: '#1A0A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(239,68,68,0.2)', overlayText: '#F87171' },
  PERILAKU: { bg: '#0A1A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(7,110,35,0.2)', overlayText: '#076E23' },
  SUBSTANSI: { bg: '#1A1A0A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(249,115,22,0.2)', overlayText: '#FB923C' },
  FINANSIAL: { bg: '#0A0A1A', text: '#FFFFFF', desc: 'rgba(255,255,255,0.6)', overlay: 'rgba(59,130,246,0.2)', overlayText: '#60A5FA' },
  FISIK: { bg: '#FDF8F1', text: '#1A1C1E', desc: '#3F493D', overlay: '#F3F3F6', overlayText: '#3F493D', border: true },
  FANTASI: { bg: '#FDF8F1', text: '#1A1C1E', desc: '#3F493D', overlay: '#F3F3F6', overlayText: '#3F493D', border: true },
};

export function ContentCategoryCard({ category, className = '' }) {
  const style = CARD_STYLE[category.overlay] || CARD_STYLE.PSIKOLOGIS;

  return (
    <Link
      to="/rating-info"
      aria-label={`Kategori konten: ${category.label}`}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-[32px] p-8 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${className}`}
      style={{
        backgroundColor: style.bg,
        border: style.border ? '1px solid rgba(191,202,186,0.3)' : 'none',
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
          className="mb-3 inline-block w-fit rounded-[6px] px-3 py-1 text-xs font-bold uppercase leading-[15px] tracking-[0.0833em]"
          style={{
            backgroundColor: style.overlay,
            color: style.overlayText,
          }}
        >
          {category.overlay}
        </span>

        <h3 className="text-[32px] font-bold leading-[32px]" style={{ color: style.text }}>
          {category.label}
        </h3>
        <p className="mt-3 max-w-[240px] text-[15px] leading-[22.75px]" style={{ color: style.desc }}>
          {category.description}
        </p>
      </div>
    </Link>
  );
}