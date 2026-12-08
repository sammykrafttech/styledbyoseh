import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { buildBookingRequestWhatsAppUrl } from '../../utils/whatsapp';

export interface SubmittedBookingRecord {
  reference: string;
  serviceName: string;
  dateFormatted: string;
  timeLabel: string;
  fullName: string;
  whatsappPhone: string;
  email: string;
  notes: string;
}

interface BookingConfirmationProps {
  record: SubmittedBookingRecord;
  onStartAnother: () => void;
}

export function BookingConfirmation({
  record,
  onStartAnother,
}: BookingConfirmationProps) {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = buildBookingRequestWhatsAppUrl(record);

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[1.75rem] border border-[#B69A70]/60 bg-white p-6 shadow-[0_20px_50px_rgba(48,35,31,0.07)] sm:p-10"
    >
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E9DED0] pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E9DED0] text-[#30231F]">
            <CheckCircle2 className="h-5 w-5 text-[#B69A70]" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
              Booking Request Submitted · Pending Stylist Confirmation
            </p>
            <h3 className="mt-0.5 font-serif text-3xl text-[#30231F]">
              Thank You, {record.fullName.split(' ')[0]}
            </h3>
          </div>
        </div>

        <div className="rounded-xl border border-[#D9C2AE] bg-[#FAF8F5] px-4 py-2 text-left sm:text-right">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#30231F]/60">
            Request Reference
          </p>
          <p className="font-mono text-sm font-semibold text-[#30231F]">
            {record.reference}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-[#30231F]/80">
        Your appointment request has been prepared. Because live schedule confirmation and hair
        specifications are coordinated directly with Styled by Oseh, please tap below to send
        your prefilled request on WhatsApp to finalize your slot.
      </p>

      {/* Summary Details */}
      <dl className="mt-6 grid gap-4 rounded-2xl bg-[#FAF8F5] p-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">Service</dt>
          <dd className="mt-1 font-medium text-[#30231F]">{record.serviceName}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
            Preferred Date &amp; Time
          </dt>
          <dd className="mt-1 font-medium text-[#30231F]">
            {record.dateFormatted} · {record.timeLabel} ({siteConfig.booking.timezoneLabel})
          </dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
            WhatsApp Number
          </dt>
          <dd className="mt-1 font-medium text-[#30231F]">{record.whatsappPhone}</dd>
        </div>
        {record.email && (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">Email</dt>
            <dd className="mt-1 font-medium text-[#30231F]">{record.email}</dd>
          </div>
        )}
      </dl>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#30231F] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] shadow-[0_12px_28px_rgba(48,35,31,0.18)] transition-colors hover:bg-[#B69A70] hover:text-[#30231F]"
        >
          <MessageCircle className="h-4 w-4" />
          Continue to WhatsApp
        </a>

        <button
          type="button"
          onClick={onStartAnother}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D9C2AE] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#30231F] transition-colors hover:bg-[#E9DED0]/60"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Booking Request
        </button>
      </div>
    </motion.div>
  );
}
