import { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck, Check } from 'lucide-react';
import { FITNESS_PROGRAMS } from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';
import { SafeImage } from '../components/SafeImage.tsx';

interface ProgramsPageProps {
  initialFocusSlug?: string | null;
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function ProgramsPage({ initialFocusSlug, onNavigate }: ProgramsPageProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialFocusSlug || 'all');

  useEffect(() => {
    setSelectedSlug(initialFocusSlug || 'all');
  }, [initialFocusSlug]);

  const displayedPrograms =
    selectedSlug === 'all'
      ? FITNESS_PROGRAMS
      : FITNESS_PROGRAMS.filter((p) => p.slug === selectedSlug);

  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
            FitTrack Programs
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-5xl">
            Structured Coaching for Every Fitness Goal
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#BDBDBD]">
            Explore our six core training disciplines across Coimbatore. Every program can be
            sampled during your free 7-day trial or paired with 1-on-1 personal training.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter training programs"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === 'all'}
            onClick={() => setSelectedSlug('all')}
            className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedSlug === 'all'
                ? 'bg-[#FF8500] text-[#0D0D0D]'
                : 'border border-[#303030] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8500]'
            }`}
          >
            All Programs ({FITNESS_PROGRAMS.length})
          </button>
          {FITNESS_PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              role="tab"
              aria-selected={selectedSlug === program.slug}
              onClick={() => setSelectedSlug(program.slug)}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedSlug === program.slug
                  ? 'bg-[#FF8500] text-[#0D0D0D]'
                  : 'border border-[#303030] bg-[#171717] text-[#F5F5F5] hover:border-[#FF8500]'
              }`}
            >
              {program.title}
            </button>
          ))}
        </div>

        {/* Programs Detailed Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {displayedPrograms.map((program) => (
            <article
              key={program.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0D0D0D]">
                <SafeImage
                  src={program.image}
                  alt={program.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FFAA00]">
                    {program.sessionFormat}
                  </p>
                  <h2 className="mt-1.5 font-display text-3xl font-bold text-[#F5F5F5]">
                    {program.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#FF8500]">{program.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">
                    {program.fullDescription}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-[#F5F5F5]">
                    {program.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#303030] pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/book-trial',
                        `?program=${encodeURIComponent(program.title)}`
                      )
                    }
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF8500] px-5 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Book Free Trial</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/schedule')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#303030] bg-[#0D0D0D] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
                  >
                    <span>Class Schedule</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
