import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BENEFITS = [
  'Jangkau jutaan pengguna IGRS',
  'Sertifikasi rating resmi nasional',
  'Dashboard manajemen mudah',
  'Proses pendaftaran cepat & gratis',
];

export function CtaDeveloperSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="developer" aria-labelledby="developer-heading" className="relative overflow-hidden py-16 lg:py-28" ref={ref}>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#0d2e36_0%,#144f57_45%,#1a6b6b_100%)]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl sm:h-80 sm:w-80 lg:h-96 lg:w-96" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-secondary/10 blur-3xl sm:h-80 sm:w-80 lg:h-96 lg:w-96" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #00bfa5 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.28em] text-primary sm:mb-4">
              Untuk Developer & Publisher
            </span>
            <h2 id="developer-heading" className="mb-4 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Daftarkan Game Anda <span className="text-primary">Sekarang</span>
            </h2>
            <p className="mb-6 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base sm:mb-8">
              Bergabunglah dengan ratusan developer dan publisher yang telah terdaftar di IGRS. Dapatkan sertifikasi
              rating resmi dan jangkau lebih banyak pengguna Indonesia.
            </p>

            <ul className="mb-8 flex flex-col gap-2 sm:mb-10" role="list">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-sm text-white/80 sm:gap-3">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <Link to="/login" className="inline-flex items-center justify-center gap-2">
                  Daftar Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                <Link to="/rating-info" className="inline-flex items-center justify-center gap-2">
                  Pelajari Lebih Lanjut
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hidden justify-center lg:flex"
            aria-hidden="true"
          >
            <div className="relative w-full max-w-md">
              <div className="space-y-4 rounded-[28px] border border-white/15 bg-white/10 p-6 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.4)] backdrop-blur-sm">
                <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                  <img src="/images/icons/igrs-logo logo.svg" alt="IGRS" className="h-6 w-auto brightness-0 invert sm:h-7" />
                  <div>
                    <p className="text-sm font-semibold text-white">Dashboard Developer</p>
                    <p className="text-xs text-white/50">Manage game ratings</p>
                  </div>
                </div>

                {[
                  { title: 'Game A', rating: 'SU', color: 'bg-green-500' },
                  { title: 'Game B', rating: '13+', color: 'bg-yellow-500' },
                  { title: 'Game C', rating: '18+', color: 'bg-red-500' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <div className="h-10 w-8 shrink-0 rounded-lg bg-white/10 sm:h-12 sm:w-9" />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-white">{item.title}</p>
                      <p className="mt-0.5 text-[10px] text-white/40">Terdaftar & Terverifikasi</p>
                    </div>
                    <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold text-white ${item.color}`}>
                      {item.rating}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-center pt-2">
                  <span className="text-xs text-white/30">+ Tambah game baru</span>
                </div>
              </div>

              <div className="absolute -right-4 -top-4 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground shadow-lg">
                ✓ Gratis
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
