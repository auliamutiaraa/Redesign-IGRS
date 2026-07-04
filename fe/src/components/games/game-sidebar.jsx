import { useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { RATING_FILTERS } from '@/data/ratings-data';
import { PLATFORM_FILTERS } from '@/data/games-data';

export function GameSidebar({ selectedRating, onRatingChange, selectedPlatforms, onTogglePlatform, onApplyFilter, onReset }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const platformState = useMemo(
    () => PLATFORM_FILTERS.map((platform) => ({
      label: platform,
      checked: selectedPlatforms.includes(platform),
    })),
    [selectedPlatforms],
  );

  return (
    <aside ref={ref} className="flex w-full flex-col gap-5 md:w-[220px] md:shrink-0 md:mr-8" aria-label="Filter game">
      <section aria-labelledby="rating-filter-heading">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-border bg-white p-4 shadow-sm"
        >
          <h3 id="rating-filter-heading" className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground md:text-base">
            RATING USIA
          </h3>
          <div className="flex flex-col gap-1" role="radiogroup" aria-label="Pilih rating usia">
            <button
              type="button"
              role="radio"
              aria-checked={!selectedRating}
              onClick={() => onRatingChange(null)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                !selectedRating
                  ? 'bg-primary/10'
                  : 'hover:bg-primary/[0.05]'
              }`}
            >
              <span className={`text-sm font-medium md:text-base ${!selectedRating ? 'text-primary' : 'text-muted-foreground'}`}>
                Semua rating
              </span>
            </button>
            {RATING_FILTERS.map((filter, i) => (
              <motion.div
                key={filter.value}
                initial={{ opacity: 0, x: -8 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.05 + i * 0.04 }}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedRating === filter.value}
                  onClick={() => onRatingChange(filter.value)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-primary/[0.05] ${
                    selectedRating === filter.value ? 'bg-primary/10' : ''
                  }`}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${filter.dotClass}`} />
                  <span className={`text-sm md:text-base ${selectedRating === filter.value ? 'font-medium text-primary' : 'text-muted-foreground'}`}>
                    {filter.label}
                  </span>
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section aria-labelledby="platform-filter-heading">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-xl border border-border bg-white p-4 shadow-sm"
        >
          <h3 id="platform-filter-heading" className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground md:text-base">
            PLATFORM
          </h3>
          <div className="flex flex-col gap-4">
            {platformState.map(({ label, checked }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -8 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.15 + i * 0.04 }}
              >
                <label className="flex cursor-pointer items-center gap-3">
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => onTogglePlatform(label)}
                  />
                  <span className="text-sm text-muted-foreground md:text-base">{label}</span>
                </label>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex flex-col gap-3"
      >
        <Button
          onClick={onApplyFilter}
          className="w-full rounded-lg bg-primary py-2.5 font-hanken-grotesk text-sm font-bold leading-none text-primary-foreground hover:opacity-90 md:py-3 md:text-base md:leading-[14px]"
        >
          Terapkan Filter
        </Button>
        <Button
          variant="outline"
          onClick={onReset}
          className="w-full rounded-lg border-border py-2.5 text-xs font-bold leading-none text-muted-foreground hover:bg-muted md:py-3 md:text-sm md:leading-[14px]"
        >
          Reset
        </Button>
      </motion.div>

      <article aria-labelledby="konsultasi-heading">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="relative rounded-xl border px-4 pb-5 pt-7 md:px-5"
          style={{
            borderColor: 'var(--primary)',
            background: 'linear-gradient(142deg, rgba(35,144,139,0.1) 0%, rgba(47,96,94,0.2) 100%)',
          }}
        >
          <div className="mb-2 flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 11.7519 2.52074 13.3827 3.41439 14.7519L2.5 18L6.07584 17.2602C7.26392 17.7361 8.58133 18 10 18Z" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h3 id="konsultasi-heading" className="font-hanken-grotesk text-xs font-bold uppercase tracking-wider text-primary md:text-sm">
              KONSULTASI ADIKSI
            </h3>
          </div>
          <h4 className="mb-1 font-hanken-grotesk text-sm font-bold leading-snug text-card-foreground md:text-base md:leading-6">
            Butuh bantuan terkait adiksi game?
          </h4>
          <p className="mb-4 font-hanken-grotesk text-sm leading-snug text-muted-foreground md:text-base md:leading-6">
            Tim ahli kami siap membantu memberikan edukasi dan solusi terbaik untuk Anda.
          </p>
          <Link
            to="/troubleshoot"
            className="inline-flex items-center gap-2 font-hanken-grotesk text-sm font-bold leading-snug text-primary transition-opacity hover:opacity-80 md:text-base md:leading-6"
          >
            Konsultasi Sekarang
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </motion.div>
      </article>
    </aside>
  );
}
