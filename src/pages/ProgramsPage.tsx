import { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck, Check, Clock } from 'lucide-react';
import { FITNESS_PROGRAMS } from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import { SafeImage } from '@/components/SafeImage.tsx';

interface ProgramsPageProps {
  initialFocusSlug?: string | null;
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: (program?: string) => void;
}

export function ProgramsPage({
  initialFocusSlug,
  onNavigate,
  onOpenBookModal,
}: ProgramsPageProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialFocusSlug || 'all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedSlug(initialFocusSlug || 'all');
  }, [initialFocusSlug]);

  const displayedPrograms =
    selectedSlug === 'all'
      ? FITNESS_PROGRAMS
      : FITNESS_PROGRAMS.filter((p) => p.slug === selectedSlug);

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              FitTrack Programs &amp; Classes
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Structured Coaching for Every Training Goal
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#BDBDBD]">
              Explore our six core training disciplines—Strength Training, Personal Training,
              HIIT, Weight Loss, Nutrition Coaching, and Yoga &amp; Flexibility.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/schedule')}
            className="inline-flex min-h-[46px] items-center gap-2 self-start rounded-full border border-[#333333] bg-[#181818] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] lg:self-auto cursor-pointer"
          >
            <Clock className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
            <span>Browse Weekly Timetable</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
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
                ? 'bg-[#FF5722] text-white'
                : 'border border-[#333333] bg-[#181818] text-white hover:border-[#FF5722]'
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
                  ? 'bg-[#FF5722] text-white'
                  : 'border border-[#333333] bg-[#181818] text-white hover:border-[#FF5722]'
              }`}
            >
              {program.title}
            </button>
          ))}
        </div>

        {/* Programs Detailed Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {displayedPrograms.map((program) => {
            const isExpanded = Boolean(expandedIds[program.id]) || selectedSlug !== 'all';
            return (
              <article
                key={program.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#333333] bg-[#202020] transition-colors hover:border-[#FF5722]/70"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#101010]">
                  <SafeImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A00]">
                        {program.sessionFormat}
                      </p>
                      <span className="rounded-full border border-[#333333] bg-[#181818] px-3 py-0.5 text-xs font-semibold text-white">
                        {program.duration}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-3xl font-bold text-white">
                      {program.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#FF5722]">{program.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">
                      {isExpanded ? program.fullDescription : program.shortDescription}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-white">
                      {program.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3 border-t border-[#333333] pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenBookModal(program.title)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Book a Class / Free Trial</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleDetails(program.id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#333333] bg-[#101010] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
                    >
                      <span>{isExpanded ? 'Show Summary' : 'Learn More'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
