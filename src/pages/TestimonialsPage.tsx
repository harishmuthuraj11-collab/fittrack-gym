import { CalendarCheck, Info, Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';

interface TestimonialsPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
            Member Feedback
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Member Testimonials &amp; Stories
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            See how coaching accountability, clean studio spaces, and tailored workouts fit into
            everyday life at FitTrack.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#303030] bg-[#171717] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFAA00]" aria-hidden="true" />
          <span>
            <strong className="text-[#F5F5F5]">Placeholder Testimonials Notice:</strong> The
            member quotes below are sample placeholder testimonials clearly marked for
            replacement once FitTrack supplies verified client reviews.
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#303030] bg-[#171717] p-6 sm:p-7"
            >
              <div>
                <Quote className="h-7 w-7 text-[#FF8500]" aria-hidden="true" />
                <blockquote className="mt-4 text-sm leading-relaxed text-[#F5F5F5]">
                  “{item.quote}”
                </blockquote>
              </div>
              <div className="mt-6 border-t border-[#303030] pt-4">
                <div className="text-sm font-bold text-[#F5F5F5]">{item.memberName}</div>
                <div className="mt-0.5 text-xs text-[#BDBDBD]">
                  {item.programTag} · {item.branchName}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-[#303030] bg-[#171717] p-8 text-center">
          <h2 className="font-display text-3xl font-bold text-[#F5F5F5]">
            Experience FitTrack Yourself
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#BDBDBD]">
            Start with a Free 7-Day Gym Trial or book a 1-on-1 personal training consultation at
            our Peelamedu flagship studio.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/book-trial')}
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF8500] px-7 py-3 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free 7-Day Trial</span>
          </button>
        </div>
      </div>
    </div>
  );
}
