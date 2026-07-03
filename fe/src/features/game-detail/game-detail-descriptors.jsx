import { LayoutGrid } from 'lucide-react';

const DESCRIPTOR_ITEMS = [
  {
    label: 'Kekerasan',
    icon: '/images/icons/igrs kekerasan.png',
  },
  {
    label: 'Interaksi Daring',
    icon: '/images/icons/igrs kekerasan daring.png',
  },
  {
    label: 'Bahasa Kasar',
    icon: '/images/icons/igrs bahasa kasar.png',
  },
  {
    label: 'Darah',
    icon: '/images/icons/igrs darah.png',
  },
];

export function GameDetailDescriptors() {
  return (
    <div className="rounded-[22px] border border-[#D9DDE0] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-3 rounded-t-[22px] bg-[#F4F7F5] px-5 py-5 border-b border-[#D9DDE0]">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7F4EA] text-[#1A5C38]">
          <LayoutGrid className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold leading-6 text-[#1A1C1E]">Deskriptor Konten</h3>
      </div>

      <div className="grid grid-cols-2 gap-5 px-5 py-5">
        {DESCRIPTOR_ITEMS.map((descriptor) => (
          <div key={descriptor.label} className="flex flex-col items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#EFF7F3]">
              <img src={descriptor.icon} alt={descriptor.label} className="h-8 w-8 object-contain" />
            </div>
            <span className="text-[12px] font-semibold leading-5 text-[#3F493D] text-center">
              {descriptor.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
