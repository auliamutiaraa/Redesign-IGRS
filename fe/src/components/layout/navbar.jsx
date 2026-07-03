import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/home-data';
import { cn } from '@/lib/utils';

const DARK_BG_PATHS = ['/'];
const ACTIVE_GREEN = '#00C950';
const ACTIVE_TEAL = '#23908B';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDarkBg = DARK_BG_PATHS.includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const showScrolled = !isDarkBg || isScrolled;

  return (
    <>
      <header
        role="banner"
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          showScrolled ? 'bg-white/92 shadow-sm backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-[64px] w-full max-w-[1728px] items-center justify-between lg:h-[104px]" style={{ paddingLeft: 'clamp(1rem, 2.5vw, 32px)', paddingRight: 'clamp(1rem, 4vw, 48px)' }}>
          <Link
            to="/"
            aria-label="IGRS - Halaman Utama"
            className="inline-flex w-fit items-center"
          >
            <img
              src="/images/logo/logo.png"
              alt="Logo IGRS"
              className="h-[34px] w-auto transition-transform duration-200 hover:scale-[1.03] lg:h-[48px]"
            />
          </Link>

          <nav
            role="navigation"
            aria-label="Navigasi utama"
            className="hidden items-center lg:flex"
          >
            <div className="flex items-center" style={{ gap: '32px' }}>
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  isActive={location.pathname === link.path}
                  showScrolled={showScrolled}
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
                'hidden h-[52px] items-center justify-center rounded-[42px] border px-[23px] text-xl font-semibold leading-[28.34px] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex xl:text-2xl',
                showScrolled
                  ? 'border-[#3F493D] text-[#3F493D] hover:bg-[#3F493D]/5'
                  : 'border-white text-white hover:bg-white/10',
              )}
            >
              Masuk
            </Link>

            <Link
              to="/login"
              className={cn(
                'hidden h-[52px] items-center justify-center rounded-[50px] px-[38px] text-xl font-semibold leading-[28.34px] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex xl:text-2xl',
                showScrolled
                  ? 'bg-[#23908B] text-white hover:opacity-90'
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
                showScrolled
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

function NavLink({ to, children, isActive, showScrolled }) {
  const isHomeActive = to === '/' && isActive;

  return (
    <Link
      to={to}
      className={cn(
        'text-lg leading-[24px] transition-colors duration-200 xl:text-xl',
        isActive
          ? 'font-bold'
          : showScrolled
            ? 'font-medium text-[#3F493D] hover:text-[#23908B]'
            : 'font-medium text-white hover:text-[#DFFFE8]',
      )}
      style={
        isActive
          ? { color: isHomeActive ? ACTIVE_GREEN : ACTIVE_TEAL }
          : undefined
      }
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
        isActive ? 'bg-[#23908B]/10 text-[#23908B]' : 'text-[#034238] hover:bg-[#034238]/5',
      )}
    >
      {children}
      <ChevronRight className="h-4 w-4 opacity-45" />
    </Link>
  );
}
