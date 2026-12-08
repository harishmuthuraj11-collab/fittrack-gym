import { useMemo, useState } from 'react';
import { CalendarCheck, Clock, Info, MapPin, RotateCcw, User } from 'lucide-react';
import {
  CLASS_CATEGORIES,
  GYM_LOCATIONS,
  SAMPLE_CLASS_SCHEDULE,
} from '../data/fittrackData.ts';
import type { ClassCategory, DayOfWeek, PageRoute } from '../types/fittrack.ts';
import {
  DAYS_OF_WEEK,
  filterClassSessions,
  groupSessionsByDay,
} from '../utils/schedule.ts';

interface SchedulePageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function SchedulePage({ onNavigate }: SchedulePageProps) {
  const [selectedBranch, setSelectedBranch] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<ClassCategory | 'All'>('All');
  const [mobileDay, setMobileDay] = useState<DayOfWeek>('Monday');

  const filteredSessions = useMemo(
    () =>
      filterClassSessions(SAMPLE_CLASS_SCHEDULE, {
        day: 'All',
        branchId: selectedBranch,
        category: selectedCategory,
      }),
    [selectedBranch, selectedCategory]
  );

  const groupedByDay = useMemo(
    () => groupSessionsByDay(filteredSessions),
    [filteredSessions]
  );

  const mobileDaySessions = groupedByDay[mobileDay];

  const resetFilters = () => {
    setSelectedBranch('all');
    setSelectedCategory('All');
  };

  const bookSession = (className: string, branchName: string) => {
    const query = `?program=${encodeURIComponent(className)}&location=${encodeURIComponent(branchName)}`;
    onNavigate('/book-trial', query);
  };

  return (
    <div className="bg-[#0D0D0D] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
              Weekly Timetable
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Class Schedule (Monday – Sunday)
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
              Check group class times between meetings and filter by FitTrack studio branch or
              training category.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/book-trial')}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start rounded-full bg-[#FF8500] px-6 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] lg:self-auto cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free 7-Day Trial</span>
          </button>
        </div>

        {/* Clearly marked Sample Data Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#303030] bg-[#171717] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFAA00]" aria-hidden="true" />
          <span>
            <strong className="text-[#F5F5F5]">Sample Timetable Notice:</strong> The sessions
            below represent sample weekly schedule data until FitTrack confirms final branch
            timings. Click any class to book your trial or enquire.
          </span>
        </div>

        {/* Location & Class Type Filters */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#303030] bg-[#171717] p-4 sm:p-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <label
              htmlFor="schedule-location-filter"
              className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
            >
              Filter by Gym Location
            </label>
            <select
              id="schedule-location-filter"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3 py-2 text-sm text-[#F5F5F5] focus:border-[#FF8500] focus:outline-none"
            >
              <option value="all">All FitTrack Locations</option>
              {GYM_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="schedule-category-filter"
              className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
            >
              Filter by Class Type
            </label>
            <select
              id="schedule-category-filter"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as ClassCategory | 'All')
              }
              className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3 py-2 text-sm text-[#F5F5F5] focus:border-[#FF8500] focus:outline-none"
            >
              <option value="All">All Class Types</option>
              {CLASS_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#303030] bg-[#0D0D0D] px-3 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Quick Category Pills/Tabs */}
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Quick class category filter">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#FF8500] text-[#0D0D0D]'
                : 'border border-[#303030] bg-[#171717] text-[#BDBDBD] hover:text-[#F5F5F5]'
            }`}
          >
            All ({SAMPLE_CLASS_SCHEDULE.length})
          </button>
          {CLASS_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#FF8500] text-[#0D0D0D]'
                  : 'border border-[#303030] bg-[#171717] text-[#BDBDBD] hover:text-[#F5F5F5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* MOBILE TIMETABLE VIEW (Day Selector + Vertically Stacked Cards) */}
        <div className="mt-8 md:hidden">
          <div
            role="tablist"
            aria-label="Select day of week"
            className="flex gap-2 overflow-x-auto pb-2"
          >
            {DAYS_OF_WEEK.map((day) => {
              const count = groupedByDay[day].length;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={mobileDay === day}
                  onClick={() => setMobileDay(day)}
                  className={`min-h-[44px] shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    mobileDay === day
                      ? 'bg-[#FF8500] text-[#0D0D0D]'
                      : 'border border-[#303030] bg-[#171717] text-[#F5F5F5]'
                  }`}
                >
                  {day.slice(0, 3)} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-4">
            {mobileDaySessions.length === 0 ? (
              <div className="rounded-2xl border border-[#303030] bg-[#171717] p-6 text-center">
                <p className="text-sm font-medium text-[#F5F5F5]">
                  No classes match your current filters for {mobileDay}.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FF8500] px-4 py-2 text-xs font-bold text-[#0D0D0D] cursor-pointer"
                >
                  Show All Classes
                </button>
              </div>
            ) : (
              mobileDaySessions.map((session) => (
                <article
                  key={session.id}
                  className="rounded-2xl border border-[#303030] bg-[#171717] p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#FFAA00]">
                    <span className="font-semibold">{session.category}</span>
                    <span className="tabular-nums">
                      {session.day} · {session.time}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-lg font-bold text-[#F5F5F5]">
                    {session.className}
                  </h2>
                  <div className="mt-3 space-y-1.5 text-xs text-[#BDBDBD]">
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-[#FF8500]" aria-hidden="true" />
                      <span>{session.trainerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[#FF8500]" aria-hidden="true" />
                      <span className="tabular-nums">
                        {session.time} · {session.duration} · {session.intensity}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#FF8500]" aria-hidden="true" />
                      <span>{session.branchName}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => bookSession(session.className, session.branchName)}
                    className="mt-4 min-h-[44px] w-full rounded-full bg-[#FF8500] px-4 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
                  >
                    Book Class / Trial
                  </button>
                </article>
              ))
            )}
          </div>
        </div>

        {/* DESKTOP WEEKLY TIMETABLE VIEW (Monday to Sunday) */}
        <div className="mt-10 hidden md:block">
          {filteredSessions.length === 0 ? (
            <div className="rounded-2xl border border-[#303030] bg-[#171717] p-10 text-center">
              <p className="text-base font-semibold text-[#F5F5F5]">
                No classes match the selected location and category filters.
              </p>
              <p className="mt-1 text-sm text-[#BDBDBD]">
                Reset filters to inspect the full Monday–Sunday schedule.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF8500] px-6 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
              >
                Reset Schedule Filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {DAYS_OF_WEEK.map((day) => {
                const daySessions = groupedByDay[day];
                if (daySessions.length === 0) return null;
                return (
                  <section
                    key={day}
                    aria-label={`${day} classes`}
                    className="overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]"
                  >
                    <div className="flex items-center justify-between border-b border-[#303030] bg-[#0D0D0D]/70 px-6 py-3.5">
                      <h2 className="font-display text-2xl font-bold tracking-wide text-[#F5F5F5]">
                        {day}
                      </h2>
                      <span className="text-xs font-medium text-[#BDBDBD] tabular-nums">
                        {daySessions.length}{' '}
                        {daySessions.length === 1 ? 'session' : 'sessions'}
                      </span>
                    </div>

                    <div className="divide-y divide-[#303030]">
                      {daySessions.map((session) => (
                        <div
                          key={session.id}
                          className="grid grid-cols-12 items-center gap-4 px-6 py-4 transition-colors hover:bg-[#0D0D0D]/50"
                        >
                          <div className="col-span-2">
                            <div className="text-sm font-bold text-[#FFAA00] tabular-nums">
                              {session.time}
                            </div>
                            <div className="text-xs text-[#BDBDBD] tabular-nums">
                              {session.duration}
                            </div>
                          </div>

                          <div className="col-span-4">
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#FF8500]">
                              {session.category}
                            </div>
                            <div className="mt-0.5 text-base font-bold text-[#F5F5F5]">
                              {session.className}
                            </div>
                          </div>

                          <div className="col-span-2 text-xs text-[#BDBDBD]">
                            <div className="font-medium text-[#F5F5F5]">
                              {session.trainerName}
                            </div>
                            <div className="mt-0.5">{session.intensity}</div>
                          </div>

                          <div className="col-span-2 text-xs text-[#BDBDBD]">
                            {session.branchName}
                          </div>

                          <div className="col-span-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                bookSession(session.className, session.branchName)
                              }
                              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#FF8500] px-4 py-2 text-xs font-bold text-[#0D0D0D] whitespace-nowrap hover:bg-[#FFAA00] cursor-pointer"
                            >
                              Book Class
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
