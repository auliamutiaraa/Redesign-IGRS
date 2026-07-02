import { Link } from 'react-router-dom';
import { FOOTER_LINKS } from '@/data/home-data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="text-primary-foreground" style={{ background: 'var(--primary)' }}>
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8" style={{ paddingTop: 52, paddingBottom: 45 }}>
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-150.25">
            <Link to="/" aria-label="IGRS Beranda" className="inline-block">
              <img
                src="/images/icons/igrs-logo lkp htm.svg"
                alt="Logo IGRS"
                className="block"
                style={{ width: 118, height: 42 }}
              />
            </Link>
            <p style={{ marginTop: 14, fontSize: 15, lineHeight: '22px', color: 'var(--primary-foreground)', fontWeight: 400 }}>
              Indonesia Game Rating System sistem klasifikasi konten game digital resmi Indonesia. Dikembangkan oleh
              Kementerian Komunikasi dan Digital RI.
            </p>
          </div>

          <div className="flex gap-8">
            <div className="w-68.75">
              <h3 className="mb-3 font-bold uppercase" style={{ fontSize: 15, lineHeight: '18px', letterSpacing: '1.2px', color: 'var(--primary-foreground)' }}>
                PUBLISHER
              </h3>
              <ul className="flex flex-col gap-2">
                {FOOTER_LINKS.publisher.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="transition-opacity duration-200 hover:opacity-80"
                      style={{ fontSize: 14, lineHeight: '20px', color: 'var(--primary-foreground)', fontWeight: 500 }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-68.75">
              <h3 className="mb-3 font-bold uppercase" style={{ fontSize: 15, lineHeight: '18px', letterSpacing: '1.2px', color: 'var(--primary-foreground)' }}>
                TENTANG
              </h3>
              <ul className="flex flex-col gap-2">
                {FOOTER_LINKS.tentang.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="transition-opacity duration-200 hover:opacity-80"
                      style={{ fontSize: 14, lineHeight: '20px', color: 'var(--primary-foreground)', fontWeight: 400 }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6" style={{ borderColor: 'rgba(191, 202, 186, 0.3)' }}>
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500, color: 'var(--primary-foreground)' }}>
              &copy; {currentYear} IGRS — Kementerian Komunikasi dan Digital RI
            </p>
            <div className="flex items-center gap-5">
              {FOOTER_LINKS.bottom.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className="transition-opacity duration-200 hover:opacity-80"
                  style={{ fontSize: 13, lineHeight: '18px', fontWeight: 500, color: 'var(--primary-foreground)' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
