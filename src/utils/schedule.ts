import type { ClassCategory, ClassSession, DayOfWeek } from '../types/fittrack.ts';

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export interface ScheduleFilterOptions {
  day: DayOfWeek | 'All';
  branchId: string;
  category: ClassCategory | 'All';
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
    Sunday: [],
  };

  for (const session of sessions) {
    grouped[session.day].push(session);
  }

  return grouped;
}
