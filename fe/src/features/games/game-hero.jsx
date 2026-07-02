import { Link } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';
export function GameHero() {
  return (
    <section className="w-full">
      {/* Breadcrumb / Back Link */}
      <div className="mb-6 flex items-center gap-2">
        <ArrowLeft className="text-[var(--primary)]" size={20} strokeWidth={2} />
        <Link to="/" className="text-xl font-bold leading-6 text-[var(--primary)] transition-opacity hover:opacity-80">
          Kembali
        </Link>
      </div>

      {/* Hero */}
      <div className="mb-6">
        <h1 className="text-[40px] font-bold leading-[41.6px] text-[var(--card-foreground)]">Cek game</h1>
        <p className="mt-2 font-hanken-grotesk text-[25px] leading-[28.8px] text-[var(--muted-foreground)]">
          14.280 game berating resmi IGRS — telusuri berdasarkan rating usia atau platform.
        </p>
      </div>

      {/* Search Bar (full width under heading) */}
      <div>
        <div className="mx-auto mt-6 w-full max-w-[760px]">
          <div className="flex w-full items-center rounded-[92px] border border-[#BFCABA] bg-white p-2 shadow-[0_6px_24px_rgba(13,68,41,0.06)]">
            <div className="flex items-center pl-4">
              <Search className="text-[#6F7A6C]" size={18} strokeWidth={2} />
            </div>
            <input
              type="text"
              placeholder="Cari gim, contoh: Subway Surfers..."
              className="flex-1 px-4 py-3 font-hanken-grotesk text-base text-[#6B7280] outline-none placeholder:text-[#6B7280]"
            />
            <button className="ml-3 rounded-[35px] bg-[var(--ring)] px-4 py-2 font-hanken-grotesk text-sm font-bold leading-[14px] text-white transition-colors hover:bg-[color-mix(in srgb, var(--ring) 90%, black)]">
              Cari
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
