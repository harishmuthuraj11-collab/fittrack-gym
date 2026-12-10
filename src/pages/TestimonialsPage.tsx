import { CalendarCheck, Info, Play, Quote, ShieldCheck, Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';

interface TestimonialsPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: () => void;
}

export function TestimonialsPage({ onOpenBookModal }: TestimonialsPageProps) {
  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
            Member Results &amp; Feedback
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Testimonials &amp; Fitness Journeys
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            See how structured coaching, FitTrack app tracking, and consistent training fit into
            member routines in Coimbatore.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#181818] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
          <span>
            <strong className="text-white">Sample Content Notice:</strong> The feedback cards
            and video placeholders below are clearly marked sample content until FitTrack
            supplies verified client reviews and approved transformation photographs.
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#333333] bg-[#202020] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-6 w-6 text-[#FF5722]" aria-hidden="true" />
                  <div className="flex items-center gap-1 text-[#FF8A00]" aria-label={`${item.rating} stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>

                {item.mediaType === 'video-placeholder' && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#333333] bg-[#181818] px-3.5 py-2.5 text-xs text-[#BDBDBD]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5722]/20 text-[#FF5722]">
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    </span>
                    <span>Video Testimonial Placeholder (Awaiting Client Clip)</span>
                  </div>
                )}

                <blockquote className="mt-4 text-sm leading-relaxed text-white">
                  “{item.quote}”
                </blockquote>

                <p className="mt-4 rounded-lg bg-[#181818] px-3 py-2 text-xs font-medium text-[#FF8A00]">
                  {item.journeyHighlight}
                </p>
              </div>
              <div className="mt-6 border-t border-[#333333] pt-4">
                <div className="text-sm font-bold text-white">{item.memberName}</div>
                <div className="mt-0.5 text-xs text-[#BDBDBD]">
                  {item.programTag} · {item.branchName}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Before & After / Verified Results Policy Card */}
        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#333333] bg-[#181818] p-6 text-sm text-[#BDBDBD]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5722]" aria-hidden="true" />
          <div>
            <h2 className="font-bold text-white">Verified Transformation Gallery Policy</h2>
            <p className="mt-1 text-xs leading-relaxed">
              FitTrack never displays fabricated before-and-after results. Genuine
              client-approved member transformation photos will be published here once provided
              by FitTrack management.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-[#333333] bg-[#202020] p-8 text-center">
          <h2 className="font-display text-3xl font-bold text-white">
            Experience FitTrack Yourself
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#BDBDBD]">
            Book a Free Trial at our Avinashi Road studio and experience structured coaching and
            the FitTrack Member App firsthand.
          </p>
          <button
            type="button"
            onClick={onOpenBookModal}
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-7 py-3 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free Trial</span>
          </button>
        </div>
      </div>
    </div>
  );
}
