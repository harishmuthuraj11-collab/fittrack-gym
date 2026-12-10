import { useState } from 'react';
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  KeyRound,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS_CONTACT, GYM_LOCATIONS } from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import { GoogleStudioMap } from '@/components/GoogleStudioMap.tsx';
import { SafeImage } from '@/components/SafeImage.tsx';

interface LocationsPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: () => void;
}

export function LocationsPage({ onOpenBookModal }: LocationsPageProps) {
  const [activeBranchId, setActiveBranchId] = useState<string>(GYM_LOCATIONS[0].id);
  const activeBranch =
    GYM_LOCATIONS.find((b) => b.id === activeBranchId) ?? GYM_LOCATIONS[0];

  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
            Studio Location &amp; Access
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            FitTrack Coimbatore – Avinashi Road
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Located directly opposite Prozone Mall on Avinashi Road with 24/7 key-fob member
            access and dedicated visitor parking.
          </p>
        </div>

        {/* Location Selector + Google Map */}
        <section
          aria-label="Interactive Google Maps Studio Locator"
          className="mt-10 rounded-2xl border border-[#333333] bg-[#181818] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#333333] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {GYM_LOCATIONS.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveBranchId(branch.id)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    activeBranch.id === branch.id
                      ? 'bg-[#FF5722] text-white'
                      : 'border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722]'
                  }`}
                >
                  {branch.name}
                </button>
              ))}
              <span className="text-xs text-[#BDBDBD]">
                (Additional branches will appear here when opened)
              </span>
            </div>

            <a
              href={activeBranch.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#FF5722] px-4 py-2 text-xs font-bold text-white hover:bg-[#FF8A00]"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get Directions</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <GoogleStudioMap branch={activeBranch} heightClass="h-[380px]" />
            </div>

            <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#333333] bg-[#202020] lg:col-span-5">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#101010]">
                <SafeImage
                  src={activeBranch.image}
                  alt={activeBranch.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3 text-xs leading-relaxed text-[#BDBDBD]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00]">
                    {activeBranch.statusLabel}
                  </p>
                  <h2 className="text-xl font-bold text-white">{activeBranch.name}</h2>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                    <div>
                      {activeBranch.addressLines.map((line) => (
                        <div key={line} className="text-white">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                    <span>{activeBranch.openingHours}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
                    <span>{activeBranch.accessNotes}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                    <a href={BUSINESS_CONTACT.mobileHref} className="text-white hover:text-[#FF8A00]">
                      {activeBranch.phone}
                    </a>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                    <a href={BUSINESS_CONTACT.emailHref} className="break-all text-white hover:text-[#FF8A00]">
                      {activeBranch.email}
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#333333] pt-4">
                  <button
                    type="button"
                    onClick={onOpenBookModal}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-4 py-2 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book Free Trial</span>
                  </button>
                  <a
                    href={BUSINESS_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#333333] bg-[#101010] px-4 py-2 text-xs font-semibold text-white hover:border-[#FF5722]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
