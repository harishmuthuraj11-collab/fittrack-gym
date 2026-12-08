import { Mail, MapPin, Phone } from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_CONTACT,
  FITNESS_PROGRAMS,
  GYM_LOCATIONS,
} from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';

interface FooterProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-dark bg-obsidian text-[#BDBDBD]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & Business Overview */}
          <div className="space-y-4">
            <a
              href="/"
              aria-label="FitTrack Gym & Personal Training Studio Home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] rounded"
            >
              <img
                src={BRAND_ASSETS.emblemLogo}
                alt="FitTrack Gym & Personal Training Studio Emblem"
                className="h-14 w-auto rounded object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-[#BDBDBD]">
              FitTrack Gym &amp; Personal Training Studio is a boutique fitness studio in
              Coimbatore offering structured group classes, 1-on-1 personal training, nutrition
              coaching, and a free 7-day trial.
            </p>
            <p className="text-xs font-semibold tracking-widest text-ember">
              {BUSINESS_CONTACT.tagline}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  { label: 'Home', path: '/' },
                  { label: 'About FitTrack', path: '/about' },
                  { label: 'Class Schedule', path: '/schedule' },
                  { label: 'Our Trainers', path: '/trainers' },
                  { label: 'Membership Pricing', path: '/pricing' },
                  { label: 'Studio Gallery', path: '/gallery' },
                  { label: 'Testimonials', path: '/testimonials' },
                  { label: 'Book Free 7-Day Trial', path: '/book-trial' },
                  { label: 'Contact Us', path: '/contact' },
                ] as { label: string; path: PageRoute }[]
              ).map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="transition-colors hover:text-ember"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Training Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FITNESS_PROGRAMS.map((program) => (
                <li key={program.id}>
                  <a
                    href={`/programs?focus=${program.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/programs', `?focus=${program.slug}`);
                    }}
                    className="transition-colors hover:text-ember"
                  >
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & 3 Locations */}
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F5F5F5]">
                Contact &amp; Studios
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.mobileHref} className="hover:text-[#F5F5F5]">
                    {BUSINESS_CONTACT.mobile}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.emailHref} className="break-all hover:text-[#F5F5F5]">
                    {BUSINESS_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                  <span className="text-xs leading-relaxed">
                    {BUSINESS_CONTACT.flagshipAddress}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                All Three Branches
              </div>
              <ul className="mt-2 space-y-1.5 text-xs">
                {GYM_LOCATIONS.map((branch) => (
                  <li key={branch.id}>
                    <a
                      href="/locations"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/locations');
                      }}
                      className="transition-colors hover:text-ember"
                    >
                      {branch.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                Social Channels
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-xs">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#BDBDBD] underline-offset-4 hover:text-ember hover:underline"
                >
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#BDBDBD] underline-offset-4 hover:text-ember hover:underline"
                >
                  Facebook
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#BDBDBD] underline-offset-4 hover:text-ember hover:underline"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-dark pt-6 text-xs text-[#BDBDBD] sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS_CONTACT.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Member portal powered separately via MoveGuru</span>
            <span aria-hidden="true">·</span>
            <a
              href="/staff-portal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/staff-portal');
              }}
              className="text-[#BDBDBD] hover:text-ember transition-colors"
            >
              Staff Lead Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
