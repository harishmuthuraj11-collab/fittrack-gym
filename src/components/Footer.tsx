import { CalendarCheck, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_CONTACT,
  FITNESS_PROGRAMS,
} from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';

interface FooterProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: () => void;
}

export function Footer({ onNavigate, onOpenBookModal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#333333] bg-[#101010] text-[#BDBDBD]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & Brand Overview */}
          <div className="space-y-4">
            <a
              href="/"
              aria-label="FitTrack – Gym & Personal Training Studio Home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]"
            >
              <img
                src={BRAND_ASSETS.emblemLogo}
                alt="FitTrack – Gym & Personal Training Studio Logo Emblem"
                className="h-16 w-auto object-contain mix-blend-lighten"
              />
            </a>
            <p className="text-sm leading-relaxed text-[#BDBDBD]">
              FitTrack – Gym &amp; Personal Training Studio is a performance-driven hybrid
              fitness studio in Coimbatore combining open-floor memberships, coached group
              classes, 1-on-1 training, and the FitTrack member app.
            </p>
            <p className="text-xs font-bold tracking-widest text-[#FF8A00]">
              {BUSINESS_CONTACT.tagline}
            </p>
            <button
              type="button"
              onClick={onOpenBookModal}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-2 text-xs font-bold text-white shadow transition-all hover:brightness-110 cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book Free Trial</span>
            </button>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  { label: 'Home', path: '/' },
                  { label: 'About FitTrack', path: '/about' },
                  { label: 'Weekly Class Schedule', path: '/schedule' },
                  { label: 'Trainers & Staff', path: '/trainers' },
                  { label: 'Membership & Pricing', path: '/pricing' },
                  { label: 'FitTrack Member App', path: '/app' },
                  { label: 'Studio Gallery', path: '/gallery' },
                  { label: 'Testimonials & Results', path: '/testimonials' },
                  { label: 'Contact & Location', path: '/contact' },
                ] as { label: string; path: PageRoute }[]
              ).map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="transition-colors hover:text-[#FF8A00]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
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
                    className="transition-colors hover:text-[#FF8A00]"
                  >
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Studio Hours */}
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Contact &amp; Studio
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.mobileHref} className="hover:text-white">
                    {BUSINESS_CONTACT.mobile}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.emailHref} className="break-all hover:text-white">
                    {BUSINESS_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <span className="text-xs leading-relaxed">
                    {BUSINESS_CONTACT.flagshipAddress}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <div className="text-xs leading-relaxed">
                    <div className="text-white">{BUSINESS_CONTACT.operatingHours}</div>
                    <div className="mt-0.5 text-[#BDBDBD]">{BUSINESS_CONTACT.accessAndParking}</div>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white">
                Follow FitTrack
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-xs">
                <a
                  href={BUSINESS_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#BDBDBD] underline-offset-4 hover:text-[#FF8A00] hover:underline"
                >
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={BUSINESS_CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#BDBDBD] underline-offset-4 hover:text-[#FF8A00] hover:underline"
                >
                  YouTube
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#BDBDBD] underline-offset-4 hover:text-[#FF8A00] hover:underline"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#333333] pt-6 text-xs text-[#BDBDBD] sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS_CONTACT.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://harishkumar-2401.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#BDBDBD] underline-offset-4 transition-colors hover:text-[#FF8A00] hover:underline"
            >
              Powered by HARISH KUMAR M
            </a>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_CONTACT.motto}</span>
            <span aria-hidden="true">·</span>
            <a
              href="/staff-portal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/staff-portal');
              }}
              className="text-[#BDBDBD] transition-colors hover:text-[#FF8A00]"
            >
              Staff Lead Portal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
