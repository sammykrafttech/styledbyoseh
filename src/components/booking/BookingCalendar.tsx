import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildCalendarGrid,
  formatMonthYear,
  getLagosTodayIso,
  parseIsoDate,
} from '../../utils/calendar';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface BookingCalendarProps {
  selectedDate: string | null;
  onSelectDate: (isoDate: string) => void;
  viewYear: number;
  viewMonth: number;
  onChangeMonth: (year: number, monthIndex: number) => void;
}

export function BookingCalendar({
  selectedDate,
  onSelectDate,
  viewYear,
  viewMonth,
  onChangeMonth,
}: BookingCalendarProps) {
  const shouldReduceMotion = useReducedMotion();
  const todayIso = getLagosTodayIso();
  const todayParts = parseIsoDate(todayIso);

  const isCurrentOrPastMonth =
    viewYear < todayParts.year ||
    (viewYear === todayParts.year && viewMonth <= todayParts.month);

  const days = buildCalendarGrid(viewYear, viewMonth);

  const handlePrevMonth = () => {
    if (isCurrentOrPastMonth) return;
    if (viewMonth === 0) {
      onChangeMonth(viewYear - 1, 11);
    } else {
      onChangeMonth(viewYear, viewMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      onChangeMonth(viewYear + 1, 0);
    } else {
      onChangeMonth(viewYear, viewMonth + 1);
    }
  };

  return (
    <div className="rounded-2xl border border-[#D9C2AE]/60 bg-white p-4 sm:p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between gap-2 pb-4">
        <div>
          <h4 className="font-serif text-2xl text-[#30231F]">
            {formatMonthYear(viewYear, viewMonth)}
          </h4>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#B69A70]">
            Africa/Lagos Timezone
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevMonth}
            disabled={isCurrentOrPastMonth}
            aria-label="Previous month"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D9C2AE] text-[#30231F] transition-colors hover:bg-[#E9DED0] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Next month"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D9C2AE] text-[#30231F] transition-colors hover:bg-[#E9DED0]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-1 border-y border-[#E9DED0] py-2 text-center">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#30231F]/60"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days Matrix */}
      <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2" role="grid" aria-label="Appointment date calendar">
        {days.map((day) => {
          if (!day.isCurrentMonth) {
            return (
              <div
                key={day.isoDate}
                aria-hidden="true"
                className="flex h-10 items-center justify-center text-xs text-[#30231F]/20 sm:h-11"
              >
                {day.dayNumber}
              </div>
            );
          }

          const isSelected = selectedDate === day.isoDate;
          const isDisabled = day.isPast || day.isUnavailable;

          return (
            <motion.button
              key={day.isoDate}
              type="button"
              disabled={isDisabled}
              whileTap={shouldReduceMotion || isDisabled ? undefined : { scale: 0.94 }}
              onClick={() => onSelectDate(day.isoDate)}
              title={day.unavailableReason ?? day.isoDate}
              aria-label={`${day.isoDate}${day.isToday ? ', Today' : ''}${
                isDisabled ? `, ${day.unavailableReason ?? 'Unavailable'}` : ''
              }`}
              aria-pressed={isSelected}
              className={`relative flex h-10 flex-col items-center justify-center rounded-xl text-xs font-medium transition-all sm:h-11 sm:text-sm ${
                isSelected
                  ? 'cursor-pointer bg-[#30231F] text-[#FAF8F5] shadow-[0_6px_16px_rgba(48,35,31,0.22)]'
                  : isDisabled
                  ? 'cursor-not-allowed bg-[#FAF8F5] text-[#30231F]/30 line-through decoration-[#30231F]/25'
                  : day.isToday
                  ? 'cursor-pointer border border-[#B69A70] bg-[#FAF8F5] text-[#30231F] hover:bg-[#E9DED0]'
                  : 'cursor-pointer border border-transparent bg-[#FAF8F5]/70 text-[#30231F] hover:border-[#D9C2AE] hover:bg-[#E9DED0]/60'
              }`}
            >
              <span>{day.dayNumber}</span>
              {day.isToday && (
                <span
                  className={`mt-0.5 h-1 w-1 rounded-full ${
                    isSelected ? 'bg-[#B69A70]' : 'bg-[#B69A70]'
                  }`}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E9DED0] pt-3 text-[11px] text-[#30231F]/70">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#30231F]" />
          Selected
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-[#B69A70] bg-[#FAF8F5]" />
          Today (Lagos)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#30231F]/20" />
          Unavailable / Past
        </span>
      </div>
    </div>
  );
}
