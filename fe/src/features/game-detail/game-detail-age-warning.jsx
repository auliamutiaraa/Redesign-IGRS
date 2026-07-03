const AGE_ROWS = [
  {
    label: '3+',
    bg: '#FFDAD6',
    text: '#93000A',
    description: 'Di bawah 13 tahun - Tidak direkomendasikan.',
    descWeight: 500,
    descColor: '#1A1C1E',
    badge: 'TIDAK SESUAI',
    badgeBg: '#BA1A1A',
    badgeText: '#fff',
  },
  {
    label: '7+',
    bg: '#B5ECC6',
    text: '#3A6D4E',
    description: '7-14 tahun - Butuh pendampingan orang tua.',
    descWeight: 500,
    descColor: '#1A1C1E',
    badge: 'PERLU PANTAUAN',
    badgeBg: '#B8EFC9',
    badgeText: '#1C5034',
  },
  {
    label: '15+',
    bg: '#23908B',
    text: '#fff',
    description: '15 tahun ke atas - Sesuai rating IGRS.',
    descWeight: 700,
    descColor: '#23908B',
    badge: 'SESUAI USIA',
    badgeBg: '#23908B',
    badgeText: '#fff',
  },
];

export function GameDetailAgeWarning() {
  return (
    <section className="rounded-[22px] border border-border bg-card p-[44px] shadow-[0_4px_20px_rgba(13,68,41,0.05)]">
      <h2 className="mb-[22px] text-xl font-bold leading-6 text-card-foreground">
        Panduan Usia
      </h2>

      <div className="rounded-2xl border border-background bg-background px-6 pb-6 pt-8">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-primary">
            <span className="text-xs font-bold text-primary-foreground">i</span>
          </div>
          <span className="text-base font-normal leading-6 text-primary">
            REKOMENDASI USIA
          </span>
        </div>

        <div className="space-y-4">
          {AGE_ROWS.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl border border-border/20 bg-card px-5 py-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold"
                  style={{ backgroundColor: row.bg, color: row.text }}
                >
                  {row.label}
                </div>
                <span
                  className="text-sm leading-5"
                  style={{ fontWeight: row.descWeight, color: row.descColor }}
                >
                  {row.description}
                </span>
              </div>

              <span
                className="inline-flex items-center rounded-lg px-3 py-[2px] text-[10px] font-bold leading-[15px]"
                style={{ backgroundColor: row.badgeBg, color: row.badgeText }}
              >
                {row.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
