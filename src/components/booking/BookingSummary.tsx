import { AlertCircle, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import type { ServiceItem } from '../../data/services';
import { formatLagosDate } from '../../utils/calendar';
import { getPaymentGatewayStatus } from '../../utils/payment';

interface BookingSummaryProps {
  service: ServiceItem;
  selectedDate: string;
  selectedTimeLabel: string;
  fullName: string;
  whatsappPhone: string;
  email: string;
  notes: string;
  policyAccepted: boolean;
  onTogglePolicy: (accepted: boolean) => void;
  policyError?: string;
}

export function BookingSummary({
  service,
  selectedDate,
  selectedTimeLabel,
  fullName,
  whatsappPhone,
  email,
  notes,
  policyAccepted,
  onTogglePolicy,
  policyError,
}: BookingSummaryProps) {
  const paymentStatus = getPaymentGatewayStatus();

  return (
    <div className="space-y-5">
      {/* Appointment Summary Card */}
      <div className="rounded-2xl border border-[#D9C2AE]/70 bg-white p-5 sm:p-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
          Appointment Request Summary
        </p>
        <h4 className="mt-1 font-serif text-3xl text-[#30231F]">
          Review Your Details
        </h4>

        <dl className="mt-6 grid gap-4 border-t border-[#E9DED0] pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
              Service
            </dt>
            <dd className="mt-1 font-medium text-[#30231F]">{service.name}</dd>
          </div>

          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
              Preferred Date
            </dt>
            <dd className="mt-1 font-medium text-[#30231F]">
              {formatLagosDate(selectedDate)}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
              Preferred Time
            </dt>
            <dd className="mt-1 font-medium text-[#30231F]">
              {selectedTimeLabel} ({siteConfig.booking.timezoneLabel})
            </dd>
          </div>

          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
              Client Name
            </dt>
            <dd className="mt-1 font-medium text-[#30231F]">{fullName}</dd>
          </div>

          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
              WhatsApp Number
            </dt>
            <dd className="mt-1 font-medium text-[#30231F]">{whatsappPhone}</dd>
          </div>

          {email.trim() && (
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
                Email Address
              </dt>
              <dd className="mt-1 font-medium text-[#30231F]">{email}</dd>
            </div>
          )}

          {service.confirmedPrice !== null && (
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
                Confirmed Price
              </dt>
              <dd className="mt-1 font-medium text-[#30231F]">
                {new Intl.NumberFormat('en-NG', {
                  style: 'currency',
                  currency: 'NGN',
                  maximumFractionDigits: 0,
                }).format(service.confirmedPrice)}
              </dd>
            </div>
          )}

          {notes.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#30231F]/55">
                Notes / Hair Details
              </dt>
              <dd className="mt-1 rounded-xl bg-[#FAF8F5] p-3 text-xs leading-relaxed text-[#30231F]/80">
                {notes}
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Future Paystack Integration Placeholder (Strictly Disabled) */}
      <div className="rounded-2xl border border-[#D9C2AE]/60 bg-[#FAF8F5] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <CreditCard className="h-4 w-4 text-[#B69A70]" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#30231F]">
              {paymentStatus.statusLabel}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E9DED0] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#30231F]/70">
            <Lock className="h-3 w-3" />
            Not Active Yet
          </span>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-[#30231F]/70">
          {paymentStatus.note}
        </p>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="mt-3.5 inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#D9C2AE] bg-white/60 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#30231F]/40"
        >
          Paystack Checkout Disabled Until Configured
        </button>
      </div>

      {/* No Refund & Advance Booking Policy */}
      <div
        className={`rounded-2xl border p-5 transition-colors ${
          policyError
            ? 'border-red-400 bg-red-50/60'
            : 'border-[#B69A70]/60 bg-[#E9DED0]/35'
        }`}
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#30231F]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#30231F]">
              {siteConfig.policies.noRefundsTitle} &amp; Advance Booking
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#30231F]/80">
              {siteConfig.policies.noRefundsSummary}{' '}
              {siteConfig.policies.advanceBookingNote}
            </p>

            <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs font-medium text-[#30231F]">
              <input
                type="checkbox"
                checked={policyAccepted}
                onChange={(e) => onTogglePolicy(e.target.checked)}
                className="mt-0.5 h-4 w-4 cursor-pointer accent-[#30231F]"
              />
              <span>
                I understand that this is an advance appointment request and acknowledge the{' '}
                <strong>No Refunds</strong> policy.
              </span>
            </label>

            {policyError && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-700">
                <AlertCircle className="h-3.5 w-3.5" />
                {policyError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
