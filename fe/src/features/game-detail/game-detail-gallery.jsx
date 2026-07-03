import { Image } from 'lucide-react';

export function GameDetailGallery() {
  return (
    <section className="rounded-[22px] border border-[#C4C6CF] bg-white pl-7 pr-[44px] pt-[44px] pb-[44px] shadow-[0_4px_20px_rgba(13,68,41,0.05)]">
      <div className="mb-[22px] flex items-center gap-3">
        <Image className="h-[18px] w-[18px] text-[#1A1C1E]" strokeWidth={1.5} />
        <h2 className="font-plus-jakarta-sans text-xl font-bold leading-6 text-[#1A1C1E]">
          Tangkapan Layar
        </h2>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex h-[280px] w-[499px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F5F5F5]"
          >
            <Image className="h-10 w-10 text-[#BFCABA]" strokeWidth={1} />
          </div>
        ))}
      </div>
    </section>
  );
}
