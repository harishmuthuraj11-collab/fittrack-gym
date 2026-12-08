import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_ASSETS, FITNESS_PROGRAMS } from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';
import { cn } from '../lib/utils.ts';

interface NavbarProps {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute, hashOrQuery?: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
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
      'relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] rounded-sm',
      active
        ? 'text-[#FF8500] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#FF8500]'
        : 'text-[#F5F5F5] hover:text-[#FFAA00]'
    );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#303030] bg-[#0D0D0D]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8 lg:px-8">
        {/* Brand Zone */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] rounded"
          aria-label="FitTrack Gym & Personal Training Studio Home"
        >
          <img
            src={BRAND_ASSETS.emblemLogo}
            alt="FitTrack Gym & Personal Training Studio Logo"
            className="h-10 w-auto rounded-md border border-[#303030] bg-[#0D0D0D] object-contain p-0.5"
          />
          <span className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
            Fit<span className="text-[#FF8500]">Track</span>
          </span>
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
            Home
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className={navLinkClass(currentPath === '/about')}
          >
            About
          </a>

          {/* Programs Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={programsOpen}
              aria-haspopup="menu"
              onClick={() => setProgramsOpen((prev) => !prev)}
              className={cn(
                navLinkClass(
                  currentPath === '/programs' ||
                    currentPath === '/schedule' ||
                    currentPath === '/pricing' ||
                    currentPath === '/locations'
                ),
                'inline-flex items-center gap-1 cursor-pointer'
              )}
            >
              <span>Programs</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-150',
                  programsOpen ? 'rotate-180 text-[#FF8500]' : ''
                )}
                aria-hidden="true"
              />
            </button>

            {programsOpen && (
              <div
                role="menu"
                aria-label="Programs and Studio Menu"
                className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-[#303030] bg-[#171717] p-2 shadow-2xl"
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
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#F5F5F5] hover:bg-[#0D0D0D] hover:text-[#FF8500] transition-colors"
                  >
                    <span>{program.title}</span>
                  </a>
                ))}
                <div className="my-1.5 border-t border-[#303030]" />
                <a
                  role="menuitem"
                  href="/programs"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/programs');
                  }}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#FF8500] hover:bg-[#0D0D0D]"
                >
                  Explore All Programs
                </a>
                <a
                  role="menuitem"
                  href="/schedule"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/schedule');
                  }}
                  className="block rounded-lg px-3 py-2 text-sm text-[#F5F5F5] hover:bg-[#0D0D0D] hover:text-[#FF8500]"
                >
                  Class Schedule
                </a>
                <a
                  role="menuitem"
                  href="/pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/pricing');
                  }}
                  className="block rounded-lg px-3 py-2 text-sm text-[#F5F5F5] hover:bg-[#0D0D0D] hover:text-[#FF8500]"
                >
                  Membership Pricing
                </a>
                <a
                  role="menuitem"
                  href="/locations"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/locations');
                  }}
                  className="block rounded-lg px-3 py-2 text-sm text-[#F5F5F5] hover:bg-[#0D0D0D] hover:text-[#FF8500]"
                >
                  Studio Locations
                </a>
              </div>
            )}
          </div>

          <a
            href="/trainers"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/trainers');
            }}
            className={navLinkClass(currentPath === '/trainers')}
          >
            Trainers
          </a>

          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/gallery');
            }}
            className={navLinkClass(currentPath === '/gallery')}
          >
            Gallery
          </a>

          <a
            href="/testimonials"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/testimonials');
            }}
            className={navLinkClass(currentPath === '/testimonials')}
          >
            Testimonials
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={navLinkClass(currentPath === '/contact')}
          >
            Contact
          </a>
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/book-trial')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FF8500] px-4 py-2 text-sm font-semibold text-[#0D0D0D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFAA00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAA00] cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free Trial</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#303030] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] lg:hidden cursor-pointer"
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
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#303030] bg-[#0D0D0D] px-4 py-4 lg:hidden max-h-[80vh] overflow-y-auto"
        >
          <div className="flex flex-col gap-1">
            {(
              [
                { label: 'Home', path: '/' },
                { label: 'About', path: '/about' },
                { label: 'Programs', path: '/programs' },
                { label: 'Class Schedule', path: '/schedule' },
                { label: 'Trainers', path: '/trainers' },
                { label: 'Pricing', path: '/pricing' },
                { label: 'Locations', path: '/locations' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'Testimonials', path: '/testimonials' },
                { label: 'Contact', path: '/contact' },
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
                    ? 'bg-[#171717] text-[#FF8500]'
                    : 'text-[#F5F5F5] hover:bg-[#171717] hover:text-[#FFAA00]'
                )}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 border-t border-[#303030] pt-4">
            <button
              type="button"
              onClick={() => handleLinkClick('/book-trial')}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FF8500] px-5 py-3 text-base font-semibold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              <span>Book Free 7-Day Trial</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
