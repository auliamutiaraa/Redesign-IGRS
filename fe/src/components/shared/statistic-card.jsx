export function StatisticCard({ badge, alt, count, label }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {/* Badge image */}
      <img
        src={badge}
        alt={alt}
        className="h-10 w-10 object-contain shrink-0 sm:h-14 sm:w-14"
        loading="lazy"
      />

      {/* Angka + label */}
      <div>
        <p className="text-lg font-bold text-foreground leading-none mb-0.5 sm:text-2xl">
          {count > 0 ? count.toLocaleString('id-ID') : '—'}
        </p>
        <p className="text-[10px] text-muted-foreground leading-tight whitespace-pre-line sm:text-xs">
          {label}
        </p>
      </div>
    </div>
  );
}
