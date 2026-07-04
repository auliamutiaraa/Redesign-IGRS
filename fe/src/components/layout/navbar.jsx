import { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/home-data';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';

const DARK_BG_PATHS = ['/']; // #00C950 is the active green hex

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isDarkBg = DARK_BG_PATHS.includes(location.pathname);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  const prevPath = useRef(location.pathname);
  useEffect(() => {
    if (prevPath.current === location.pathname) return;
    prevPath.current = location.pathname;
    setMobileOpen(false);
  }, [location.pathname]);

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
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 lg:h-20">
          <Link
            to="/"
            aria-label="IGRS - Halaman Utama"
            className="inline-flex w-fit items-center"
          >
            <img
              src="/images/logo/logo.png"
              alt="Logo IGRS"
              className="h-7.5 w-auto transition-transform duration-200 hover:scale-[1.03] sm:h-9 lg:h-10.5"
            />
          </Link>

          {/* Desktop Nav — rendered only when not mobile */}
          {!isMobile && (
            <nav role="navigation" aria-label="Navigasi utama" className="flex items-center">
              <div className="flex items-center gap-6 xl:gap-8">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    isActive={location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path))}
                    showScrolled={showScrolled}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </nav>
          )}

          <div className="flex items-center justify-end gap-4">
            {/* Desktop buttons */}
            {!isMobile && (
              <>
                <Link
                  to="/login"
                  className={cn(
                    'inline-flex h-10 min-w-25 items-center justify-center rounded-full border px-4 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 lg:text-base',
                    showScrolled
                      ? 'border-(--foreground)/25 text-foreground hover:bg-(--foreground)/5'
                      : 'border-white text-white hover:bg-white/10',
                  )}
                >
                  Masuk
                </Link>
                <Link
                  to="/login"
                  className={cn(
                    'inline-flex h-10 min-w-25 items-center justify-center rounded-full px-4 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 lg:text-base',
                    showScrolled
                      ? 'bg-foreground text-white hover:brightness-90'
                      : 'bg-white text-foreground hover:bg-white/90',
                  )}
                >
                  Daftar
                </Link>
              </>
            )}

            {/* Mobile trigger + Sheet */}
            {isMobile && (
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    aria-label="Buka menu navigasi"
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
                      showScrolled
                        ? 'border-(--foreground)/20 text-foreground hover:bg-(--foreground)/5'
                        : 'border-white/50 text-white hover:bg-white/10',
                    )}
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                </SheetTrigger>

                <SheetContent side="right" showCloseButton={false} className="flex w-[min(340px,86vw)] flex-col border-l p-0">
                  <div className="flex items-center justify-between border-b px-5 py-4">
                    <Link to="/" className="inline-flex items-center" onClick={() => setMobileOpen(false)}>
                      <img src="/images/icons/igrs-logo lkp htm.svg" alt="IGRS" className="h-11 w-auto" />
                    </Link>
                    <SheetClose asChild>
                      <button
                        type="button"
                        aria-label="Tutup menu"
                        className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-(--foreground)/5"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </SheetClose>
                  </div>

                  <nav className="flex-1 space-y-2 overflow-y-auto p-4" aria-label="Navigasi mobile">
                    {NAV_LINKS.map((link) => (
                      <MobileNavLink key={link.path} to={link.path} isActive={location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path))}>
                        {link.label}
                      </MobileNavLink>
                    ))}
                  </nav>

                  <div className="grid gap-3 border-t p-4">
                    <SheetClose asChild>
                      <Link
                        to="/login"
                        className="flex h-12 items-center justify-center rounded-full border border-(--foreground)/20 text-base font-bold text-foreground transition-colors hover:bg-(--foreground)/5"
                      >
                        Masuk
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        to="/login"
                        className="flex h-12 items-center justify-center rounded-full bg-foreground text-base font-bold text-white transition-colors hover:brightness-90"
                      >
                        Daftar
                      </Link>
                    </SheetClose>
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </header>
    </>
  );
}

function NavLink({ to, children, isActive, showScrolled }) {
  return (
    <Link
      to={to}
      className={cn(
        'text-base leading-6 transition-colors duration-200 lg:text-lg',
        isActive
          ? 'font-bold'
          : showScrolled
            ? 'font-medium text-muted-foreground hover:text-primary'
            : 'font-medium text-white hover:text-[#DFFFE8]',
      )}
      style={
        isActive
          ? { color: 'var(--primary)' }
          : undefined
      }
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ to, children, isActive }) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors',
        isActive ? 'bg-(--primary)/10 text-primary' : 'text-foreground hover:bg-(--foreground)/5',
      )}
    >
      {children}
      <ChevronRight className="h-4 w-4 opacity-45" />
    </Link>
  );
}
