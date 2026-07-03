import { Link } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';
export function GameHero() {
  return (
    <section className="w-full">
<<<<<<< HEAD
      <div className="mb-5 flex items-center gap-2">
        <ArrowLeft className="text-[#23908B]" size={18} strokeWidth={2} />
        <Link to="/" className="text-lg font-bold leading-6 text-[#23908B] transition-opacity hover:opacity-80">
=======
      {/* Breadcrumb / Back Link */}
      <div className="mb-6 flex items-center gap-2">
        <ArrowLeft className="text-[var(--primary)]" size={20} strokeWidth={2} />
        <Link to="/" className="text-xl font-bold leading-6 text-[var(--primary)] transition-opacity hover:opacity-80">
>>>>>>> 67a3c1f21bacf20e5c7ff0e8cc72035e87349873
          Kembali
        </Link>
      </div>

<<<<<<< HEAD
      <div className="mb-5">
        <h1 className="text-[32px] font-bold leading-[38.4px] text-[#1A1C1E]">Cek game</h1>
        <p className="mt-2 font-hanken-grotesk text-[18px] leading-[26px] text-[#3F493D]">
=======
      {/* Hero */}
      <div className="mb-6">
        <h1 className="text-[40px] font-bold leading-[41.6px] text-[var(--card-foreground)]">Cek game</h1>
        <p className="mt-2 font-hanken-grotesk text-[25px] leading-[28.8px] text-[var(--muted-foreground)]">
>>>>>>> 67a3c1f21bacf20e5c7ff0e8cc72035e87349873
          14.280 game berating resmi IGRS — telusuri berdasarkan rating usia atau platform.
        </p>
      </div>

<<<<<<< HEAD
      <div className="w-full">
        <div className="flex w-full items-center rounded-[92px] border border-[#BFCABA] bg-white p-2 shadow-[0_4px_20px_0px_rgba(13,68,41,0.05)]">
          <div className="flex items-center pl-4">
            <Search className="text-[#6F7A6C]" size={18} strokeWidth={2} />
=======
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
>>>>>>> 67a3c1f21bacf20e5c7ff0e8cc72035e87349873
          </div>
          <input
            type="text"
            placeholder="Cari gim, contoh: Subway Surfers..."
            className="flex-1 px-4 py-[9px] font-hanken-grotesk text-sm text-[#6B7280] outline-none placeholder:text-[#6B7280]"
          />
          <button className="rounded-[35px] bg-[#FE7303] px-8 py-3 font-hanken-grotesk text-sm font-bold leading-[14px] text-white transition-colors hover:bg-[#e76600]">
            Cari
          </button>
        </div>
      </div>
    </section>
  );
}
