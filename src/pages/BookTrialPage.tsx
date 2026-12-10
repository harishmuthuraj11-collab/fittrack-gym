import { CheckCircle2, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONTACT } from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import { TrialBookingForm } from '@/components/forms/TrialBookingForm.tsx';

interface BookTrialPageProps {
  initialParams?: URLSearchParams;
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function BookTrialPage({ initialParams, onNavigate }: BookTrialPageProps) {
  const initialValues = initialParams
    ? {
        program: initialParams.get('program') || undefined,
        location: initialParams.get('location') || undefined,
        bookingType:
          initialParams.get('type') === 'Personal Training Consultation'
            ? ('Personal Training Consultation' as const)
            : undefined,
      }
    : undefined;

  return (
    <div className="bg-[#101010] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
                {BUSINESS_CONTACT.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                Book Your Free Trial or Coaching Session
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
                Experience FitTrack coaching, modern strength equipment, and the FitTrack Member
                App at our Avinashi Road studio in Coimbatore.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#333333] bg-[#181818] p-6">
              <h2 className="text-base font-bold text-white">What Happens Next</h2>
              <ul className="space-y-3 text-sm text-[#BDBDBD]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]"
                    aria-hidden="true"
                  />
                  <span>
                    Instant booking reference generated and sent directly to our studio desk.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]"
                    aria-hidden="true"
                  />
                  <span>
                    Our FitTrack coordinator confirms your preferred slot by phone or email.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]"
                    aria-hidden="true"
                  />
                  <span>
                    Enjoy visitor parking on-site and a guided orientation with our coaching
                    team.
                  </span>
                </li>
              </ul>

              <div className="border-t border-[#333333] pt-4 text-xs text-[#BDBDBD] space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.flagshipAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.operatingHours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.mobileHref} className="hover:text-white">
                    {BUSINESS_CONTACT.mobile}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#333333] bg-[#202020] p-4 text-xs text-[#BDBDBD]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]"
                aria-hidden="true"
              />
              <span>
                No credit card or online payment is required for your Free Trial. Your details
                are used strictly by FitTrack staff to schedule your studio visit.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TrialBookingForm
              initialValues={initialValues}
              onSuccessExploreSchedule={() => onNavigate('/schedule')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
