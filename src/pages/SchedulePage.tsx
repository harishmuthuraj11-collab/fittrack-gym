import { useMemo, useState } from 'react';
import { CalendarCheck, Clock, Info, MapPin, RotateCcw, Sun, Sunset, User } from 'lucide-react';
import {
  CLASS_CATEGORIES,
  SAMPLE_CLASS_SCHEDULE,
} from '@/data/fittrackData.ts';
import type { ClassCategory, DayOfWeek, PageRoute, SessionPeriod } from '@/types/fittrack.ts';
import {
  DAYS_OF_WEEK,
  filterClassSessions,
  groupSessionsByDay,
} from '@/utils/schedule.ts';

interface SchedulePageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: (program?: string) => void;
}

export function SchedulePage({ onOpenBookModal }: SchedulePageProps) {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | 'All'>('All');
  const [selectedPeriod, setSelectedPeriod] = useState<SessionPeriod | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<ClassCategory | 'All'>('All');
  const [mobileDay, setMobileDay] = useState<DayOfWeek>('Monday');

  const filteredSessions = useMemo(
    () =>
      filterClassSessions(SAMPLE_CLASS_SCHEDULE, {
        day: selectedDay,
        branchId: 'all',
        category: selectedCategory,
        period: selectedPeriod,
      }),
    [selectedDay, selectedPeriod, selectedCategory]
  );

  const groupedByDay = useMemo(
    () => groupSessionsByDay(filteredSessions),
    [filteredSessions]
  );

  const mobileDaySessions = groupedByDay[mobileDay];

  const resetFilters = () => {
    setSelectedDay('All');
    setSelectedPeriod('All');
    setSelectedCategory('All');
  };

  return (
    <div className="bg-[#101010] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Weekly Timetable
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Class Schedule (Monday – Saturday)
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
              Browse morning and evening studio sessions across Monday to Saturday. Operating
              hours: 06:00 AM – 10:00 PM.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBookModal()}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-6 py-2.5 text-sm font-bold text-white hover:brightness-110 lg:self-auto cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free Trial</span>
          </button>
        </div>

        {/* Editable Sample Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#181818] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
          <span>
            <strong className="text-white">Editable Timetable Placeholders:</strong> Session
            times and coach assignments below are editable placeholders until FitTrack confirms
            final class timings. Click any session to reserve a trial slot.
          </span>
        </div>

        {/* Interactive Day, Morning/Evening & Class Type Filters */}
        <div className="mt-6 space-y-4 rounded-2xl border border-[#333333] bg-[#181818] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="schedule-day-filter"
                className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
              >
                Select Day (Mon – Sat)
              </label>
              <select
                id="schedule-day-filter"
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value as DayOfWeek | 'All')}
                className="mt-2 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3 py-2 text-sm text-white focus:border-[#FF5722] focus:outline-none"
              >
                <option value="All">All Days (Monday – Saturday)</option>
                {DAYS_OF_WEEK.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]">
                Session Window
              </span>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {(['All', 'Morning', 'Evening'] as const).map((period) => (
                  <button
                    key={period}
                    type="button"
                    onClick={() => setSelectedPeriod(period)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedPeriod === period
                        ? 'bg-[#FF5722] text-white'
                        : 'border border-[#333333] bg-[#101010] text-[#BDBDBD] hover:text-white'
                    }`}
                  >
                    {period === 'Morning' && <Sun className="h-3.5 w-3.5" aria-hidden="true" />}
                    {period === 'Evening' && <Sunset className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{period}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="schedule-category-filter"
                className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
              >
                Program / Class Type
              </label>
              <select
                id="schedule-category-filter"
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value as ClassCategory | 'All')
                }
                className="mt-2 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3 py-2 text-sm text-white focus:border-[#FF5722] focus:outline-none"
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
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#333333] bg-[#101010] px-3 py-2 text-xs font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE TIMETABLE VIEW */}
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
                      ? 'bg-[#FF5722] text-white'
                      : 'border border-[#333333] bg-[#181818] text-white'
                  }`}
                >
                  {day.slice(0, 3)} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-4">
            {mobileDaySessions.length === 0 ? (
              <div className="rounded-2xl border border-[#333333] bg-[#181818] p-6 text-center">
                <p className="text-sm font-medium text-white">
                  No classes match your current filters for {mobileDay}.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FF5722] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Show All Classes
                </button>
              </div>
            ) : (
              mobileDaySessions.map((session) => (
                <article
                  key={session.id}
                  className="rounded-2xl border border-[#333333] bg-[#202020] p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#FF8A00]">
                      {session.category} · {session.period}
                    </span>
                    <span className="rounded-full bg-[#FF5722]/15 px-2.5 py-0.5 font-semibold text-[#FF5722]">
                      {session.availability}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-lg font-bold text-white">{session.className}</h2>
                  <div className="mt-3 space-y-1.5 text-xs text-[#BDBDBD]">
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                      <span>{session.trainerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                      <span className="tabular-nums">
                        {session.time} · {session.duration} · {session.intensity}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                      <span>{session.branchName}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBookModal(session.className)}
                    className="mt-4 min-h-[44px] w-full rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-4 py-2.5 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
                  >
                    Book a Class
                  </button>
                </article>
              ))
            )}
          </div>
        </div>

        {/* DESKTOP WEEKLY TIMETABLE VIEW */}
        <div className="mt-10 hidden md:block">
          {filteredSessions.length === 0 ? (
            <div className="rounded-2xl border border-[#333333] bg-[#181818] p-10 text-center">
              <p className="text-base font-semibold text-white">
                No classes match the selected filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF5722] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#FF8A00] cursor-pointer"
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
                    className="overflow-hidden rounded-2xl border border-[#333333] bg-[#181818]"
                  >
                    <div className="flex items-center justify-between border-b border-[#333333] bg-[#202020] px-6 py-3.5">
                      <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                        {day}
                      </h2>
                      <span className="text-xs font-medium text-[#BDBDBD] tabular-nums">
                        {daySessions.length}{' '}
                        {daySessions.length === 1 ? 'session' : 'sessions'}
                      </span>
                    </div>

                    <div className="divide-y divide-[#333333]">
                      {daySessions.map((session) => (
                        <div
                          key={session.id}
                          className="grid grid-cols-12 items-center gap-4 px-6 py-4 transition-colors hover:bg-[#202020]/70"
                        >
                          <div className="col-span-2">
                            <div className="text-sm font-bold text-[#FF8A00] tabular-nums">
                              {session.time}
                            </div>
                            <div className="text-xs text-[#BDBDBD] tabular-nums">
                              {session.period} · {session.duration}
                            </div>
                          </div>

                          <div className="col-span-4">
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#FF5722]">
                              {session.category}
                            </div>
                            <div className="mt-0.5 text-base font-bold text-white">
                              {session.className}
                            </div>
                          </div>

                          <div className="col-span-2 text-xs text-[#BDBDBD]">
                            <div className="font-medium text-white">{session.trainerName}</div>
                            <div className="mt-0.5">{session.intensity}</div>
                          </div>

                          <div className="col-span-2">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                session.availability === 'Available'
                                  ? 'bg-[#FF5722]/15 text-[#FF8A00]'
                                  : 'bg-amber-500/15 text-amber-300'
                              }`}
                            >
                              {session.availability}
                            </span>
                          </div>

                          <div className="col-span-2 flex justify-end">
                            <button
                              type="button"
                              onClick={() => onOpenBookModal(session.className)}
                              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-4 py-2 text-xs font-bold text-white whitespace-nowrap hover:brightness-110 cursor-pointer"
                            >
                              Book a Class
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
