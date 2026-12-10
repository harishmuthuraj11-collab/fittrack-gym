import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarCheck, ChevronDown, Menu, Smartphone, X } from 'lucide-react';
import { BRAND_ASSETS, FITNESS_PROGRAMS } from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import { cn } from '@/lib/utils.ts';
import WovenGlassButton from '@/components/ui/woven-glass-button';

interface NavbarProps {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute, hashOrQuery?: string) => void;
  onOpenBookModal: () => void;
}

export function Navbar({ currentPath, onNavigate, onOpenBookModal }: NavbarProps) {
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProgramsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProgramsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (path: PageRoute, query?: string) => {
    setProgramsOpen(false);
    setMobileMenuOpen(false);
    onNavigate(path, query);
  };

  const navLinkClass = (active: boolean) =>
    cn(
      'relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] rounded-sm',
      active ? 'text-[#FF5722]' : 'text-white hover:text-[#FF8A00]'
    );

  const isProgramsActive =
    currentPath === '/programs' ||
    currentPath === '/schedule' ||
    currentPath === '/pricing' ||
    currentPath === '/app' ||
    currentPath === '/locations';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#333333] bg-[#101010]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:gap-6 lg:px-8">
        {/* Supplied FitTrack Logo Emblem (Original Proportions) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]"
          aria-label="FitTrack – Gym & Personal Training Studio Home"
        >
          <img
            src={BRAND_ASSETS.emblemLogo}
            alt="FitTrack – Gym & Personal Training Studio Logo"
            className="h-11 w-auto object-contain rounded-md mix-blend-lighten"
          />
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-2xl font-extrabold tracking-tight text-white">
              Fit<span className="text-[#FF5722]">Track</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-[#BDBDBD]">
              Gym &amp; Personal Training
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={navLinkClass(currentPath === '/')}
          >
            <span>Home</span>
            {currentPath === '/' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00]"
              />
            )}
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className={navLinkClass(currentPath === '/about')}
          >
            <span>About</span>
            {currentPath === '/about' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00]"
              />
            )}
          </a>

          {/* Programs Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={programsOpen}
              aria-haspopup="menu"
              onClick={() => setProgramsOpen((prev) => !prev)}
              className={cn(
                navLinkClass(isProgramsActive),
                'inline-flex items-center gap-1 cursor-pointer'
              )}
            >
              <span>Programs</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-150',
                  programsOpen ? 'rotate-180 text-[#FF5722]' : ''
                )}
                aria-hidden="true"
              />
              {isProgramsActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00]"
                />
              )}
            </button>

            <AnimatePresence>
              {programsOpen && (
                <motion.div
                  role="menu"
                  aria-label="Programs and Studio Menu"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-[#333333] bg-[#181818] p-2 shadow-2xl"
                >
                  <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]">
                    Training Programs
                  </div>
                  {FITNESS_PROGRAMS.map((program) => (
                    <a
                      key={program.id}
                      role="menuitem"
                      href={`/programs?focus=${program.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick('/programs', `?focus=${program.slug}`);
                      }}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-white transition-colors hover:bg-[#202020] hover:text-[#FF8A00]"
                    >
                      <span>{program.title}</span>
                      <span className="text-[11px] text-[#BDBDBD]">{program.duration}</span>
                    </a>
                  ))}
                  <div className="my-1.5 border-t border-[#333333]" />
                  <a
                    role="menuitem"
                    href="/programs"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/programs');
                    }}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#FF5722] hover:bg-[#202020]"
                  >
                    All Programs &amp; Classes
                  </a>
                  <a
                    role="menuitem"
                    href="/schedule"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/schedule');
                    }}
                    className="block rounded-lg px-3 py-2 text-sm text-white hover:bg-[#202020] hover:text-[#FF8A00]"
                  >
                    Weekly Class Schedule
                  </a>
                  <a
                    role="menuitem"
                    href="/pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/pricing');
                    }}
                    className="block rounded-lg px-3 py-2 text-sm text-white hover:bg-[#202020] hover:text-[#FF8A00]"
                  >
                    Membership &amp; Pricing
                  </a>
                  <a
                    role="menuitem"
                    href="/app"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/app');
                    }}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white hover:bg-[#202020] hover:text-[#FF8A00]"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                    <span>FitTrack Member App</span>
                  </a>
                  <a
                    role="menuitem"
                    href="/locations"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/locations');
                    }}
                    className="block rounded-lg px-3 py-2 text-sm text-white hover:bg-[#202020] hover:text-[#FF8A00]"
                  >
                    Studio Location &amp; Access
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="/trainers"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/trainers');
            }}
            className={navLinkClass(currentPath === '/trainers')}
          >
            <span>Trainers</span>
            {currentPath === '/trainers' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00]"
              />
            )}
          </a>

          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/gallery');
            }}
            className={navLinkClass(currentPath === '/gallery')}
          >
            <span>Gallery</span>
            {currentPath === '/gallery' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00]"
              />
            )}
          </a>

          <a
            href="/testimonials"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/testimonials');
            }}
            className={navLinkClass(currentPath === '/testimonials')}
          >
            <span>Testimonials</span>
            {currentPath === '/testimonials' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00]"
              />
            )}
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={navLinkClass(currentPath === '/contact')}
          >
            <span>Contact</span>
            {currentPath === '/contact' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00]"
              />
            )}
          </a>
        </nav>

        {/* Persistent Book Free Trial Woven Glass CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:inline-flex items-center">
            <WovenGlassButton
              size="header"
              label="Book Free Trial"
              onActivate={onOpenBookModal}
            />
          </div>

          <button
            type="button"
            onClick={onOpenBookModal}
            className="inline-flex sm:hidden min-h-[40px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-3.5 py-2 text-xs font-bold text-white shadow cursor-pointer"
          >
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book Free Trial</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#333333] bg-[#181818] text-white hover:border-[#FF5722] hover:text-[#FF8A00] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#333333] bg-[#101010] lg:hidden"
          >
            <div className="max-h-[78vh] overflow-y-auto px-4 py-4">
              <div className="flex flex-col gap-1">
                {(
                  [
                    { label: 'Home', path: '/' },
                    { label: 'About FitTrack', path: '/about' },
                    { label: 'Programs & Classes', path: '/programs' },
                    { label: 'Weekly Class Schedule', path: '/schedule' },
                    { label: 'Trainers & Staff', path: '/trainers' },
                    { label: 'Membership & Pricing', path: '/pricing' },
                    { label: 'FitTrack Member App', path: '/app' },
                    { label: 'Studio Location', path: '/locations' },
                    { label: 'Gallery', path: '/gallery' },
                    { label: 'Testimonials', path: '/testimonials' },
                    { label: 'Contact Us', path: '/contact' },
                  ] as { label: string; path: PageRoute }[]
                ).map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.path);
                    }}
                    className={cn(
                      'flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium transition-colors',
                      currentPath === item.path
                        ? 'bg-[#202020] text-[#FF5722]'
                        : 'text-white hover:bg-[#181818] hover:text-[#FF8A00]'
                    )}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-4 border-t border-[#333333] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBookModal();
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-3 text-base font-bold text-white cursor-pointer"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Book Free Trial</span>
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
