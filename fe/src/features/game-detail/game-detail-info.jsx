import { Info } from 'lucide-react';

function InfoRow({ label, children, accent }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm font-semibold leading-5 text-muted-foreground">{label}</span>
      <span className={`text-right text-sm font-semibold leading-5 ${accent ? 'text-primary' : 'text-card-foreground'}`}>{children}</span>
    </div>
  );
}

export function GameDetailInfo({ game }) {
  const genre = game.genre || (game.categories || []).slice(0, 2).join(', ');

  return (
    <div className="rounded-[22px] border border-border bg-card shadow-[0_12px_48px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-3 rounded-t-[22px] bg-muted px-5 py-4 border-b border-border">
        <Info className="h-5 w-5 text-card-foreground" strokeWidth={1.5} />
        <h3 className="text-base font-semibold leading-6 text-card-foreground">Informasi Game</h3>
      </div>

      <div className="space-y-5 px-5 py-5">
        <InfoRow label="Penerbit">{game.publisher || '-'}</InfoRow>
        <InfoRow label="Developer">{game.developer || '-'}</InfoRow>
        <InfoRow label="Tahun Rilis">{game.releaseDate?.split('-')[0] || '-'}</InfoRow>
        <InfoRow label="Genre">{genre || '-'}</InfoRow>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold leading-5 text-muted-foreground">Platform</span>
          <div className="flex flex-wrap gap-2">
            {(game.platforms || []).slice(0, 2).map((p) => (
              <span
                key={p}
                className={`inline-flex items-center rounded-[8px] border border-border bg-muted px-2.5 py-1 text-[10px] font-semibold leading-4 ${p === 'Android' ? 'text-primary' : 'text-card-foreground'}`}
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        <InfoRow label="Harga" accent>Gratis (F2P)</InfoRow>
        <InfoRow label="Mode">Online Multiplayer</InfoRow>
        <InfoRow label="Ukuran">~2.5 GB</InfoRow>

        <div className="space-y-3 pt-9">
          <a
            href="#"
            className="flex h-11 w-full items-center justify-center rounded-[12px] bg-card-foreground text-sm font-semibold leading-5 text-primary-foreground transition-opacity hover:opacity-90"
          >
            Play Store
          </a>
          <a
            href="#"
            className="flex h-11 w-full items-center justify-center rounded-[12px] bg-card-foreground text-sm font-semibold leading-5 text-primary-foreground transition-opacity hover:opacity-90"
          >
            App Store
          </a>
        </div>
      </div>
    </div>
  );
}
