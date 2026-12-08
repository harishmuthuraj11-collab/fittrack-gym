import { useState } from 'react';
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { GYM_LOCATIONS } from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';
import { GoogleStudioMap } from '../components/GoogleStudioMap.tsx';
import { SafeImage } from '../components/SafeImage.tsx';

interface LocationsPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function LocationsPage({ onNavigate }: LocationsPageProps) {
  const [activeBranchId, setActiveBranchId] = useState<string>(GYM_LOCATIONS[0].id);
  const activeBranch =
    GYM_LOCATIONS.find((b) => b.id === activeBranchId) ?? GYM_LOCATIONS[0];

  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
            Studio Branches
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Three FitTrack Gym Locations
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Visit our confirmed flagship studio on Avinashi Road, Peelamedu, Coimbatore, or
            view upcoming branch locations.
          </p>
        </div>

        {/* Interactive Branch Selector + Google Map */}
        <section
          aria-label="Interactive Google Maps Studio Locator"
          className="mt-10 rounded-2xl border border-[#303030] bg-[#171717] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#303030] pb-4">
            <div className="flex flex-wrap gap-2">
              {GYM_LOCATIONS.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveBranchId(branch.id)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    activeBranch.id === branch.id
                      ? 'bg-[#FF8500] text-[#0D0D0D]'
                      : 'border border-[#303030] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#FF8500]'
                  }`}
                >
                  {branch.name}
                </button>
              ))}
            </div>

            <a
              href={activeBranch.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#FF8500] px-4 py-2 text-xs font-bold text-[#0D0D0D] hover:bg-[#FFAA00]"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get Directions</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5">
            <GoogleStudioMap branch={activeBranch} heightClass="h-[380px]" />
          </div>
        </section>

        {/* All Three Branch Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {GYM_LOCATIONS.map((branch) => (
            <article
              key={branch.id}
              className={`flex flex-col overflow-hidden rounded-2xl border ${
                branch.id === activeBranch.id
                  ? 'border-[#FF8500] bg-[#171717]'
                  : 'border-[#303030] bg-[#171717]'
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0D0D0D]">
                <SafeImage
                  src={branch.image}
                  alt={branch.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      branch.isPlaceholder ? 'text-[#BDBDBD]' : 'text-[#FF8500]'
                    }`}
                  >
                    {branch.statusLabel}
                  </p>
                  <h2 className="mt-1.5 text-xl font-bold text-[#F5F5F5]">{branch.name}</h2>

                  {branch.isPlaceholder && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#303030] bg-[#0D0D0D] p-3 text-xs text-[#BDBDBD]">
                      <Info
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFAA00]"
                        aria-hidden="true"
                      />
                      <span>
                        Placeholder branch details pending official address and timings from
                        FitTrack.
                      </span>
                    </div>
                  )}

                  <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#BDBDBD]">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                        aria-hidden="true"
                      />
                      <div>
                        {branch.addressLines.map((line) => (
                          <div key={line} className="text-[#F5F5F5]">
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                        aria-hidden="true"
                      />
                      <span>{branch.openingHours}</span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                        aria-hidden="true"
                      />
                      <span>{branch.phone}</span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                        aria-hidden="true"
                      />
                      <span className="break-all">{branch.email}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#303030] pt-5">
                  <a
                    href={branch.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FF8500] px-4 py-2 text-xs font-bold text-[#0D0D0D] hover:bg-[#FFAA00]"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/book-trial',
                        `?location=${encodeURIComponent(branch.name)}`
                      )
                    }
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#303030] bg-[#0D0D0D] px-4 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book Trial</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
