import { LayoutGrid } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';

const DESCRIPTOR_ICONS = {
  Violence: '/images/icons/igrs kekerasan.png',
  'Online Interactions': '/images/icons/igrs kekerasan daring.png',
  Language: '/images/icons/igrs bahasa kasar.png',
  Blood: '/images/icons/igrs darah.png',
  Horror: '/images/icons/igrs horror.png',
  Gambling: '/images/icons/igrs judi.png',
  'Sexuality/Pornography': '/images/icons/igrs porno.png',
  Drugs: '/images/icons/igrs rokok.png',
  'Character Appearance': '/images/icons/igrs-logo lkp pth.svg',
};

const DESCRIPTOR_ITEMS = CATEGORIES
  .filter((c) => DESCRIPTOR_ICONS[c.value])
  .map((c) => ({ label: c.label, icon: DESCRIPTOR_ICONS[c.value] }));

export function GameDetailDescriptors() {
  return (
    <div className="rounded-[22px] border border-border bg-card shadow-[0_12px_48px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-3 rounded-t-[22px] bg-muted px-5 py-5 border-b border-border">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7F4EA] text-[#1A5C38]">
          <LayoutGrid className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold leading-6 text-card-foreground">Deskriptor Konten</h3>
      </div>

      <div className="grid grid-cols-2 gap-5 px-5 py-5">
        {DESCRIPTOR_ITEMS.map((descriptor) => (
          <div key={descriptor.label} className="flex flex-col items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#EFF7F3]">
              <img src={descriptor.icon} alt={descriptor.label} className="h-8 w-8 object-contain" />
            </div>
            <span className="text-[12px] font-semibold leading-5 text-muted-foreground text-center">
              {descriptor.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
