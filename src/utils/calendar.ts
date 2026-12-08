import { siteConfig } from '../config/siteConfig';

export interface CalendarDay {
  isoDate: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isPast: boolean;
  isUnavailable: boolean;
  unavailableReason?: string;
}

export interface TimeSlotOption {
  id: string;
  label: string;
  period: 'Morning' | 'Afternoon';
  available: boolean;
}

/**
 * Returns the current date string (YYYY-MM-DD) in Africa/Lagos timezone.
 */
export function getLagosTodayIso(): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: siteConfig.booking.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date());
}

export function parseIsoDate(isoDate: string): { year: number; month: number; day: number } {
  const [y, m, d] = isoDate.split('-').map(Number);
  return { year: y, month: m - 1, day: d };
}

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function formatLagosDate(isoDate: string): string {
  const { year, month, day } = parseIsoDate(isoDate);
  const utcDate = new Date(Date.UTC(year, month, day, 12, 0, 0));
  return new Intl.DateTimeFormat('en-NG', {
    timeZone: siteConfig.booking.timezone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(utcDate);
}

export function formatMonthYear(year: number, monthIndex: number): string {
  const utcDate = new Date(Date.UTC(year, monthIndex, 15, 12, 0, 0));
  return new Intl.DateTimeFormat('en-US', {
    timeZone: siteConfig.booking.timezone,
    month: 'long',
    year: 'numeric',
  }).format(utcDate);
}

export function getWeekdayInLagos(year: number, monthIndex: number, day: number): number {
  return new Date(Date.UTC(year, monthIndex, day, 12, 0, 0)).getUTCDay();
}

/**
 * Determines whether a given date is unavailable based on configurable rules.
 * Replace with a live API check when backend availability is connected.
 */
export function checkDateAvailability(
  isoDate: string,
  lagosTodayIso: string
): { isPast: boolean; isUnavailable: boolean; reason?: string } {
  const isPast = isoDate < lagosTodayIso;
  if (isPast) {
    return { isPast: true, isUnavailable: true, reason: 'Past date' };
  }

  const { year, month, day } = parseIsoDate(isoDate);
  const weekday = getWeekdayInLagos(year, month, day);

  if (siteConfig.booking.closedWeekdays.includes(weekday)) {
    return { isPast: false, isUnavailable: true, reason: 'Closed (Sample Schedule)' };
  }

  if ((siteConfig.booking.blockedDates as readonly string[]).includes(isoDate)) {
    return { isPast: false, isUnavailable: true, reason: 'Unavailable' };
  }

  // Sample illustrative unavailability on the 18th & 27th of months for UI clarity
  if (day === 18 || day === 27) {
    return { isPast: false, isUnavailable: true, reason: 'Sample fully booked date' };
  }

  return { isPast: false, isUnavailable: false };
}

export function buildCalendarGrid(year: number, monthIndex: number): CalendarDay[] {
  const lagosTodayIso = getLagosTodayIso();
  const firstWeekday = getWeekdayInLagos(year, monthIndex, 1);
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const prevMonthLastDay = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate();

  const days: CalendarDay[] = [];

  // Leading days from previous month (padding)
  for (let i = firstWeekday - 1; i >= 0; i--) {
    const dayNum = prevMonthLastDay - i;
    const prevDate = new Date(Date.UTC(year, monthIndex - 1, dayNum));
    const iso = toIsoDate(prevDate.getUTCFullYear(), prevDate.getUTCMonth(), prevDate.getUTCDate());
    days.push({
      isoDate: iso,
      dayNumber: dayNum,
      isCurrentMonth: false,
      isToday: iso === lagosTodayIso,
      isPast: true,
      isUnavailable: true,
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = toIsoDate(year, monthIndex, day);
    const { isPast, isUnavailable, reason } = checkDateAvailability(iso, lagosTodayIso);
    days.push({
      isoDate: iso,
      dayNumber: day,
      isCurrentMonth: true,
      isToday: iso === lagosTodayIso,
      isPast,
      isUnavailable,
      unavailableReason: reason,
    });
  }

  // Trailing days to complete 6 rows (42 cells) or 5 rows cleanly
  const totalCells = days.length <= 35 ? 35 : 42;
  let nextDay = 1;
  while (days.length < totalCells) {
    const nextDate = new Date(Date.UTC(year, monthIndex + 1, nextDay));
    const iso = toIsoDate(nextDate.getUTCFullYear(), nextDate.getUTCMonth(), nextDate.getUTCDate());
    days.push({
      isoDate: iso,
      dayNumber: nextDay,
      isCurrentMonth: false,
      isToday: iso === lagosTodayIso,
      isPast: false,
      isUnavailable: true,
    });
    nextDay++;
  }

  return days;
}

/**
 * Generates configurable sample time slots for a selected date.
 */
export function getSampleTimeSlotsForDate(isoDate: string): TimeSlotOption[] {
  const { year, month, day } = parseIsoDate(isoDate);
  const weekday = getWeekdayInLagos(year, month, day);

  return siteConfig.booking.sampleTimeSlots.map((slot) => {
    // Sample rule so visitors see both open and held slots clearly
    const isSampleHeld =
      (siteConfig.booking.sampleUnavailableRules.wednesdayAfternoonDisabled &&
        weekday === 3 &&
        slot.id === '14:00') ||
      (day % 4 === 0 && slot.id === '11:30');

    return {
      ...slot,
      available: !isSampleHeld,
    };
  });
}

export function generateBookingReference(isoDate: string): string {
  const compactDate = isoDate.replace(/-/g, '');
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `SBO-${compactDate}-${suffix}`;
}
