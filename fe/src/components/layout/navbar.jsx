import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/home-data';
import { cn } from '@/lib/utils';

const ACTIVE_GREEN = '#00C950';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        role="banner"
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          isScrolled ? 'bg-white/92 shadow-sm backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="mx-auto grid h-[76px] w-full max-w-[1728px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 lg:h-[134px] lg:grid-cols-[260px_1fr_280px] lg:px-[43px]">
          <Link
            to="/"
            aria-label="IGRS - Halaman Utama"
            className="group inline-flex w-fit items-center"
          >
            <img
              src={isScrolled ? '/images/icons/igrs-logo lkp htm.svg' : '/images/icons/igrs-logo lkp pth.svg'}
              alt="Logo IGRS"
              className="h-[42px] w-auto transition-transform duration-200 group-hover:scale-[1.03] lg:h-[65px]"
            />
          </Link>

          <nav
            role="navigation"
            aria-label="Navigasi utama"
            className="hidden items-center justify-center lg:flex"
          >
            <div className="flex items-center gap-8 xl:gap-[45px]">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  isActive={location.pathname === link.path}
                  isScrolled={isScrolled}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="flex items-center justify-end gap-4">
            <Link
              to="/login"
              className={cn(
                'hidden h-[52px] items-center justify-center rounded-full border px-[23px] text-xl font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex xl:text-2xl',
                isScrolled
                  ? 'border-[#034238]/25 text-[#034238] hover:bg-[#034238]/5'
                  : 'border-white text-white hover:bg-white/10',
              )}
            >
              Masuk
            </Link>

            <Link
              to="/login"
              className={cn(
                'hidden h-[52px] items-center justify-center rounded-full px-[38px] text-xl font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex xl:text-2xl',
                isScrolled
                  ? 'bg-[#034238] text-white hover:bg-[#062f29]'
                  : 'bg-white text-[#034238] hover:bg-white/90',
              )}
            >
              Daftar
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
              aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden',
                isScrolled
                  ? 'border-[#034238]/20 text-[#034238] hover:bg-[#034238]/5'
                  : 'border-white/50 text-white hover:bg-white/10',
              )}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          aria-label="Tutup navigasi mobile"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        id="mobile-nav-menu"
        role="dialog"
        aria-label="Navigasi mobile"
        aria-modal="true"
        className={cn(
          'fixed bottom-0 right-0 top-0 z-50 flex w-[min(340px,86vw)] flex-col bg-white shadow-2xl transition-all duration-300 ease-out lg:hidden',
          isMobileMenuOpen ? 'visible translate-x-0' : 'invisible translate-x-full pointer-events-none',
        )}
      >
        <div className="flex items-center justify-between border-b border-[#034238]/10 px-5 py-4">
          <Link to="/" className="inline-flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
            <img src="/images/icons/igrs-logo lkp htm.svg" alt="IGRS" className="h-11 w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Tutup menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#034238] hover:bg-[#034238]/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4" aria-label="Navigasi mobile">
          {NAV_LINKS.map((link) => (
            <MobileNavLink
              key={link.path}
              to={link.path}
              isActive={location.pathname === link.path}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </MobileNavLink>
          ))}
        </nav>

        <div className="grid gap-3 border-t border-[#034238]/10 p-4">
          <Link
            to="/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex h-12 items-center justify-center rounded-full border border-[#034238]/20 text-base font-bold text-[#034238] transition-colors hover:bg-[#034238]/5"
          >
            Masuk
          </Link>
          <Link
            to="/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex h-12 items-center justify-center rounded-full bg-[#034238] text-base font-bold text-white transition-colors hover:bg-[#062f29]"
          >
            Daftar
          </Link>
        </div>
      </aside>
    </>
  );
}

function NavLink({ to, children, isActive, isScrolled }) {
  return (
    <Link
      to={to}
      className={cn(
        'relative text-xl font-bold leading-[29px] transition-colors duration-200 xl:text-2xl',
        isActive
          ? 'text-[#00C950]'
          : isScrolled
            ? 'text-[#034238] hover:text-[#00A843]'
            : 'text-white hover:text-[#DFFFE8]',
      )}
      style={isActive ? { color: ACTIVE_GREEN } : undefined}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ to, children, isActive, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        'flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors',
        isActive ? 'bg-[#00C950]/10 text-[#00A843]' : 'text-[#034238] hover:bg-[#034238]/5',
      )}
    >
      {children}
      <ChevronRight className="h-4 w-4 opacity-45" />
    </Link>
  );
}
