import type { ClassCategory, ClassSession, DayOfWeek, SessionPeriod } from '../types/fittrack.ts';

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export interface ScheduleFilterOptions {
  day: DayOfWeek | 'All';
  branchId: string;
  category: ClassCategory | 'All';
  period?: SessionPeriod | 'All';
}

export function filterClassSessions(
  sessions: ClassSession[],
  filters: ScheduleFilterOptions
): ClassSession[] {
  return sessions.filter((session) => {
    if (filters.day !== 'All' && session.day !== filters.day) {
      return false;
    }
    if (filters.branchId !== 'all' && session.branchId !== filters.branchId) {
      return false;
    }
    if (filters.category !== 'All' && session.category !== filters.category) {
      return false;
    }
    if (filters.period && filters.period !== 'All' && session.period !== filters.period) {
      return false;
    }
    return true;
  });
}

export function groupSessionsByDay(
  sessions: ClassSession[]
): Record<DayOfWeek, ClassSession[]> {
  const grouped: Record<DayOfWeek, ClassSession[]> = {
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
  };

  for (const session of sessions) {
    grouped[session.day].push(session);
  }

  return grouped;
}
