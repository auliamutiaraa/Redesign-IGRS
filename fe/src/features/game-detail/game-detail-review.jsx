import { FileText } from 'lucide-react';

export function GameDetailReview({ game }) {
  return (
    <section className="rounded-[22px] border border-[#C4C6CF] bg-white p-[44px] shadow-[0_4px_20px_rgba(13,68,41,0.05)]">
      <div className="mb-[22px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="h-[26px] w-[26px] text-[#1A1C1E]" strokeWidth={1.5} />
          <h2 className="text-[25px] font-medium leading-6 text-[#1A1C1E]">
            Ringkasan Review
          </h2>
        </div>

        <span className="inline-flex items-center rounded-full bg-[#23908B] px-4 py-1 text-xl font-bold leading-5 text-white">
          Ulasan Resmi IGRS
        </span>
      </div>

      <div className="space-y-4">
        <p className="text-base leading-[26px] text-[#3F493D]">
          {game.description} — Game ini menampilkan simulasi dan mekanisme yang
          direpresentasikan secara detail, menciptakan pengalaman yang intens dan
          menegangkan bagi pemain.
        </p>

        <p className="text-base leading-[26px] text-[#3F493D]">
          Ketika karakter lawan dieliminasi, terdapat animasi yang nyata meskipun elemen
          kekerasan ditampilkan secara minimal. Nuansa yang kuat dalam permainan ini
          menciptakan pengalaman yang secara psikologis lebih intens. Komunikasi antar
          pemain melalui fitur interaksi daring tetap aktif selama pertandingan.
          Permainan ini cocok untuk remaja di atas 15 tahun yang sudah dapat memahami
          konteks simulasi dan membedakannya dari realita.
        </p>
      </div>
    </section>
  );
}
