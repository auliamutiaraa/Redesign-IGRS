import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const RATING_FILTERS = [
  { value: 'SU', label: '3+ Semua usia', dotColor: '#4CAF50' },
  { value: '7+', label: '7+ tahun ke atas', dotColor: '#FFEB3B' },
  { value: '13+', label: '13+ tahun ke atas', dotColor: '#2196F3' },
  { value: '15+', label: '15+ tahun ke atas', dotColor: '#9C27B0' },
  { value: '18+', label: '18+ Dewasa saja', dotColor: '#F44336' },
];

export const PLATFORMS = ['Android', 'iOS', 'PC / Windows', 'Console'];

export const PLATFORM_MAP = {
  'PC / Windows': 'PC',
  Console: ['PlayStation', 'Xbox', 'Nintendo Switch'],
};

export function GameSidebar({ selectedRating, onRatingChange, selectedPlatforms, onTogglePlatform, onApplyFilter, onReset }) {
  const platformState = useMemo(
    () => PLATFORMS.map((platform) => ({
      label: platform,
      checked: selectedPlatforms.includes(platform),
    })),
    [selectedPlatforms],
  );

  return (
    <aside className="flex w-full flex-col gap-5 lg:w-[220px] lg:shrink-0 lg:mr-8">
      {/* Rating Filter */}
      <div className="rounded-[12px] border border-[#BFCABA] bg-white p-4 shadow-[0_4px_20px_0px_rgba(13,68,41,0.05)]">
        <h3 className="mb-4 text-base font-bold uppercase leading-[14px] tracking-[0.0437em] text-[var(--muted-foreground)]">
          RATING USIA
        </h3>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onRatingChange(null)}
            className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left transition-colors ${
              !selectedRating
                ? 'bg-[rgba(35,144,139,0.1)]'
                : 'hover:bg-[rgba(35,144,139,0.05)]'
            }`}
          >
            <span className={`text-base font-medium ${!selectedRating ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`}>
              Semua rating
            </span>
          </button>
          {RATING_FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => onRatingChange(filter.value)}
              className={`flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left transition-colors hover:bg-[rgba(35,144,139,0.05)] ${
                selectedRating === filter.value ? 'bg-[rgba(35,144,139,0.1)]' : ''
              }`}
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: filter.dotColor }}
              />
              <span className={`text-base ${selectedRating === filter.value ? 'font-medium text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`}>
                {filter.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Platform Filter */}
      <div className="rounded-[12px] border border-[#BFCABA] bg-white p-4 shadow-[0_4px_20px_0px_rgba(13,68,41,0.05)]">
        <h3 className="mb-4 text-base font-bold uppercase leading-[14px] tracking-[0.0437em] text-[var(--muted-foreground)]">
          PLATFORM
        </h3>
        <div className="flex flex-col gap-4">
          {platformState.map(({ label, checked }) => (
            <label
              key={label}
              className="flex cursor-pointer items-center gap-3"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onTogglePlatform(label)}
                className="h-4 w-4 rounded-[4px] border border-[#6F7A6C] text-[var(--primary)] focus:ring-[var(--primary)]"
              />
              <span className="text-base text-[var(--muted-foreground)]">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onApplyFilter}
          className="w-full rounded-[8px] bg-[var(--primary)] py-3 text-center font-hanken-grotesk text-base font-bold leading-[14px] text-white transition-colors hover:opacity-90"
        >
          Terapkan Filter
        </button>
        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-[8px] border border-[#BFCABA] py-3 text-center text-sm font-bold leading-[14px] text-[var(--muted-foreground)] transition-colors hover:bg-gray-50"
        >
          Reset
        </button>
      </div>

      {/* Konsultasi Adiksi */}
      <div
        className="relative rounded-[12px] border px-5 pb-5 pt-[28px]"
        style={{
          borderColor: 'var(--primary)',
          background: 'linear-gradient(142deg, rgba(35,144,139,0.1) 0%, rgba(47,96,94,0.2) 100%)',
        }}
      >
        <div className="mb-2 flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 11.7519 2.52074 13.3827 3.41439 14.7519L2.5 18L6.07584 17.2602C7.26392 17.7361 8.58133 18 10 18Z" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-hanken-grotesk text-sm font-bold uppercase leading-[14px] tracking-[0.05em] text-[var(--primary)]">
            KONSULTASI ADIKSI
          </span>
        </div>
        <h4 className="mb-1 font-hanken-grotesk text-base font-bold leading-6 text-[var(--card-foreground)]">
          Butuh bantuan terkait adiksi game?
        </h4>
        <p className="mb-4 font-hanken-grotesk text-base leading-6 text-[var(--muted-foreground)]">
          Tim ahli kami siap membantu memberikan edukasi dan solusi terbaik untuk Anda.
        </p>
        <Link
          to="/troubleshoot"
          className="inline-flex items-center gap-2 font-hanken-grotesk text-base font-bold leading-6 text-[var(--primary)] transition-opacity hover:opacity-80"
        >
          Konsultasi Sekarang
          <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
        </Link>
      </div>
    </aside>
  );
}
