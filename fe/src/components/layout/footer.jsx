import { Link } from 'react-router-dom';
import { FOOTER_LINKS } from '@/data/home-data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pt-[52px] pb-[45px] sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-150.25">
            <Link to="/" aria-label="IGRS Beranda" className="inline-block">
              <img
                src="/images/icons/igrs-logo lkp htm.svg"
                alt="Logo IGRS"
                className="block h-[42px] w-[118px]"
              />
            </Link>
            <p className="mt-[14px] text-[15px] leading-[22px] font-normal text-primary-foreground">
              Indonesia Game Rating System sistem klasifikasi konten game digital resmi Indonesia. Dikembangkan oleh
              Kementerian Komunikasi dan Digital RI.
            </p>
          </div>

          <div className="flex gap-8">
            <div className="w-68.75">
              <h3 className="mb-3 text-[15px] leading-[18px] font-bold tracking-[1.2px] uppercase text-primary-foreground">
                PUBLISHER
              </h3>
              <ul className="flex flex-col gap-2">
                {FOOTER_LINKS.publisher.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-[14px] leading-[20px] font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-80"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-68.75">
              <h3 className="mb-3 text-[15px] leading-[18px] font-bold tracking-[1.2px] uppercase text-primary-foreground">
                TENTANG
              </h3>
              <ul className="flex flex-col gap-2">
                {FOOTER_LINKS.tentang.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-[14px] leading-[20px] font-normal text-primary-foreground transition-opacity duration-200 hover:opacity-80"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/30 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-[13px] leading-[18px] font-medium text-primary-foreground">
              &copy; {currentYear} IGRS — Kementerian Komunikasi dan Digital RI
            </p>
            <div className="flex items-center gap-5">
              {FOOTER_LINKS.bottom.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className="text-[13px] leading-[18px] font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-80"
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
