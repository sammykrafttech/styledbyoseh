import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Info } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import {
  formatLagosDate,
  getSampleTimeSlotsForDate,
  type TimeSlotOption,
} from '../../utils/calendar';

interface TimeSlotPickerProps {
  selectedDate: string | null;
  selectedTimeId: string | null;
  onSelectTime: (slot: TimeSlotOption) => void;
}

export function TimeSlotPicker({
  selectedDate,
  selectedTimeId,
  onSelectTime,
}: TimeSlotPickerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!selectedDate) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#D9C2AE] bg-white/60 p-8 text-center">
        <Clock className="h-6 w-6 text-[#B69A70]" />
        <p className="mt-3 font-serif text-2xl text-[#30231F]">Select a Date First</p>
        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#30231F]/65">
          Choose an available date on the calendar to view sample appointment windows in{' '}
          {siteConfig.booking.timezoneLabel}.
        </p>
      </div>
    );
  }

  const slots = getSampleTimeSlotsForDate(selectedDate);

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D9C2AE]/60 bg-white p-5 sm:p-6">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
          Preferred Time Window
        </p>
        <h4 className="mt-1 font-serif text-2xl text-[#30231F]">
          {formatLagosDate(selectedDate)}
        </h4>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {slots.map((slot) => {
            const isSelected = selectedTimeId === slot.id;
            return (
              <motion.button
                key={slot.id}
                type="button"
                disabled={!slot.available}
                whileTap={shouldReduceMotion || !slot.available ? undefined : { scale: 0.97 }}
                onClick={() => onSelectTime(slot)}
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-[#30231F] bg-[#30231F] text-[#FAF8F5] shadow-[0_6px_16px_rgba(48,35,31,0.16)]'
                    : !slot.available
                    ? 'cursor-not-allowed border-[#E9DED0] bg-[#FAF8F5] text-[#30231F]/35 line-through'
                    : 'border-[#D9C2AE]/80 bg-[#FAF8F5]/70 text-[#30231F] hover:border-[#30231F] hover:bg-[#E9DED0]/60'
                }`}
              >
                <div>
                  <p className="text-sm font-medium">{slot.label}</p>
                  <p
                    className={`text-[10px] uppercase tracking-[0.14em] ${
                      isSelected ? 'text-[#E9DED0]' : 'text-[#30231F]/55'
                    }`}
                  >
                    {slot.period}
                  </p>
                </div>
                <span
                  className={`text-[10px] uppercase tracking-[0.12em] ${
                    isSelected
                      ? 'text-[#B69A70]'
                      : slot.available
                      ? 'text-[#B69A70]'
                      : 'text-[#30231F]/35'
                  }`}
                >
                  {slot.available ? (isSelected ? 'Selected' : 'Open') : 'Held'}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Explicit transparency note on sample availability */}
      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#E9DED0] bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-[#30231F]/75">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
        <p>
          Displayed times are <strong>sample scheduling windows</strong> for your booking
          request. Final slot confirmation is arranged directly with Styled by Oseh on WhatsApp.
        </p>
      </div>
    </div>
  );
}
