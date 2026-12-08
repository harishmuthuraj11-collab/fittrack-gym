import { ArrowRight, CalendarCheck, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_CONTACT, WHY_CHOOSE_BENEFITS } from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';
import { SafeImage } from '../components/SafeImage.tsx';

interface AboutPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
              About Us
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-5xl">
              Built in Coimbatore for Measurable, Lasting Strength
            </h1>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              FitTrack Gym &amp; Personal Training Studio is a boutique fitness studio focused
              on helping people achieve healthier lifestyles through professional coaching,
              modern equipment, and personalized fitness programs.
            </p>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              Whether you are stepping onto a gym floor for the first time, balancing early
              morning workouts between meetings, or seeking dedicated 1-on-1 personal training
              and nutrition guidance, our studio environment keeps coaching approachable and
              accountable.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/book-trial')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF8500] px-6 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Claim Free 7-Day Trial</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#303030] bg-[#171717] px-6 py-2.5 text-sm font-semibold text-[#F5F5F5] hover:border-[#FF8500] cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#303030] bg-[#171717] p-6 sm:p-8">
              <div className="flex justify-center border-b border-[#303030] pb-6">
                <SafeImage
                  src={BRAND_ASSETS.emblemLogo}
                  alt="FitTrack Gym & Personal Training Studio Brand Emblem"
                  className="max-h-56 w-auto object-contain"
                />
              </div>
              <div className="mt-6 space-y-3 text-sm text-[#BDBDBD]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#F5F5F5]">Flagship Branch:</strong>{' '}
                    {BUSINESS_CONTACT.flagshipAddress}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#F5F5F5]">Member App Ecosystem:</strong> Active
                    FitTrack members manage workout logs and memberships via MoveGuru; this
                    website connects visitors to trial passes, schedules, and studio coaching.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-[#303030] pt-14">
          <h2 className="font-display text-3xl font-bold text-[#F5F5F5]">
            Why Choose FitTrack
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_BENEFITS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#303030] bg-[#171717] p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-[#FF8500]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#F5F5F5]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
