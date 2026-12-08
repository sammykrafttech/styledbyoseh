import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { servicesData } from '../../data/services';
import {
  formatLagosDate,
  generateBookingReference,
  getLagosTodayIso,
  parseIsoDate,
  type TimeSlotOption,
} from '../../utils/calendar';
import { buildGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { BookingCalendar } from './BookingCalendar';
import {
  BookingConfirmation,
  type SubmittedBookingRecord,
} from './BookingConfirmation';
import { BookingSummary } from './BookingSummary';
import { TimeSlotPicker } from './TimeSlotPicker';

export type BookingStep = 1 | 2 | 3 | 4;

const STEP_LABELS: { step: BookingStep; title: string }[] = [
  { step: 1, title: 'Service' },
  { step: 2, title: 'Date & Time' },
  { step: 3, title: 'Your Details' },
  { step: 4, title: 'Summary' },
];

interface BookingSectionProps {
  selectedServiceId: string;
  onSelectServiceId: (serviceId: string) => void;
  step: BookingStep;
  onStepChange: (step: BookingStep) => void;
  externalResetToken: number;
}

interface FormErrors {
  fullName?: string;
  whatsappPhone?: string;
  email?: string;
  policy?: string;
}

export function BookingSection({
  selectedServiceId,
  onSelectServiceId,
  step,
  onStepChange,
  externalResetToken,
}: BookingSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const todayParts = parseIsoDate(getLagosTodayIso());

  const [viewYear, setViewYear] = useState<number>(todayParts.year);
  const [viewMonth, setViewMonth] = useState<number>(todayParts.month);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlotOption | null>(null);

  const [fullName, setFullName] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [policyAccepted, setPolicyAccepted] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [stepNotice, setStepNotice] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    token: number;
    record: SubmittedBookingRecord;
  } | null>(null);

  const activeSubmittedRecord =
    submittedRecord && submittedRecord.token === externalResetToken
      ? submittedRecord.record
      : null;

  const activeService =
    servicesData.find((s) => s.id === selectedServiceId) ?? servicesData[0];

  const validateCustomerDetails = (): boolean => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const cleanedDigits = whatsappPhone.replace(/[^\d+]/g, '');
    if (cleanedDigits.length < 8) {
      nextErrors.whatsappPhone = 'Please enter a valid WhatsApp phone number.';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    setStepNotice(null);

    if (step === 1) {
      onStepChange(2);
      return;
    }

    if (step === 2) {
      if (!selectedDate) {
        setStepNotice('Please choose an available date on the calendar.');
        return;
      }
      if (!selectedTimeSlot) {
        setStepNotice('Please select a preferred time window.');
        return;
      }
      onStepChange(3);
      return;
    }

    if (step === 3) {
      if (validateCustomerDetails()) {
        onStepChange(4);
      }
    }
  };

  const handleSubmitRequest = () => {
    if (!selectedDate || !selectedTimeSlot) {
      onStepChange(2);
      setStepNotice('Please confirm your preferred date and time.');
      return;
    }

    if (!validateCustomerDetails()) {
      onStepChange(3);
      return;
    }

    if (!policyAccepted) {
      setErrors((prev) => ({
        ...prev,
        policy: 'Please acknowledge the advance booking and no-refund policy before submitting.',
      }));
      return;
    }

    const reference = generateBookingReference(selectedDate);
    setSubmittedRecord({
      token: externalResetToken,
      record: {
        reference,
        serviceName: activeService.name,
        dateFormatted: formatLagosDate(selectedDate),
        timeLabel: selectedTimeSlot.label,
        fullName: fullName.trim(),
        whatsappPhone: whatsappPhone.trim(),
        email: email.trim(),
        notes: notes.trim(),
      },
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    onStepChange(1);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    setPolicyAccepted(false);
    setErrors({});
    setStepNotice(null);
  };

  return (
    <section
      id="booking"
      className="border-t border-[#D9C2AE]/40 bg-[#E9DED0]/35 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
              Appointment Concierge
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal text-[#30231F] sm:text-5xl">
              Reserve Your Chair
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#30231F]/75">
              Select your service, choose a preferred date and time in{' '}
              {siteConfig.booking.timezoneLabel}, and submit your request directly to Styled by
              Oseh on WhatsApp.
            </p>
          </div>

          <a
            href={buildGeneralInquiryWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#30231F] underline decoration-[#B69A70] underline-offset-4 transition-colors hover:text-[#B69A70]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#B69A70]" />
            <span>Need Clarification? Message WhatsApp</span>
          </a>
        </div>

        {/* Main Interactive Shell */}
        <div className="mt-10">
          {activeSubmittedRecord ? (
            <BookingConfirmation record={activeSubmittedRecord} onStartAnother={handleReset} />
          ) : (
            <div className="overflow-hidden rounded-[1.75rem] border border-[#D9C2AE]/70 bg-[#FAF8F5] shadow-[0_24px_60px_rgba(48,35,31,0.06)]">
              {/* Stepper Header */}
              <div className="border-b border-[#D9C2AE]/60 bg-white px-5 py-4 sm:px-8">
                <div className="grid grid-cols-4 gap-2">
                  {STEP_LABELS.map((item) => {
                    const isCurrent = step === item.step;
                    const isCompleted = step > item.step;
                    const canJump = item.step < step;

                    return (
                      <button
                        key={item.step}
                        type="button"
                        disabled={!canJump}
                        onClick={() => {
                          if (canJump) {
                            onStepChange(item.step);
                            setStepNotice(null);
                          }
                        }}
                        className={`flex flex-col items-start gap-1 rounded-xl p-2 text-left transition-colors sm:flex-row sm:items-center sm:gap-2.5 ${
                          canJump ? 'cursor-pointer hover:bg-[#FAF8F5]' : 'cursor-default'
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
                            isCurrent
                              ? 'bg-[#30231F] text-[#FAF8F5]'
                              : isCompleted
                              ? 'bg-[#B69A70] text-[#30231F]'
                              : 'border border-[#D9C2AE] text-[#30231F]/45'
                          }`}
                        >
                          {isCompleted ? <Check className="h-3.5 w-3.5" /> : item.step}
                        </span>
                        <span
                          className={`text-[10px] font-medium uppercase tracking-[0.14em] sm:text-xs ${
                            isCurrent
                              ? 'text-[#30231F]'
                              : isCompleted
                              ? 'text-[#30231F]/80'
                              : 'text-[#30231F]/45'
                          }`}
                        >
                          {item.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Step Body */}
              <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                            Step 01
                          </p>
                          <h3 className="mt-1 font-serif text-3xl text-[#30231F]">
                            Choose Your Service
                          </h3>
                        </div>
                        <span className="rounded-full bg-[#E9DED0]/80 px-3.5 py-1.5 text-xs font-medium text-[#30231F]">
                          Selected: {activeService.name}
                        </span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {servicesData.map((service) => {
                          const isSelected = service.id === selectedServiceId;
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => onSelectServiceId(service.id)}
                              className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-3.5 text-left transition-all ${
                                isSelected
                                  ? 'border-[#30231F] bg-white shadow-[0_8px_22px_rgba(48,35,31,0.08)]'
                                  : 'border-[#D9C2AE]/60 bg-white/70 hover:border-[#B69A70] hover:bg-white'
                              }`}
                            >
                              <img
                                src={service.image}
                                alt={service.name}
                                className="h-16 w-14 shrink-0 rounded-xl object-cover object-top"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#B69A70]">
                                  {service.category}
                                </p>
                                <p className="truncate font-serif text-xl text-[#30231F]">
                                  {service.name}
                                </p>
                                <p className="mt-0.5 text-[11px] text-[#30231F]/65">
                                  {service.durationPlaceholder}
                                </p>
                              </div>
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                  isSelected
                                    ? 'border-[#30231F] bg-[#30231F] text-white'
                                    : 'border-[#D9C2AE]'
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-5">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                            Step 02 &amp; 03
                          </p>
                          <h3 className="mt-1 font-serif text-3xl text-[#30231F]">
                            Select Date &amp; Time
                          </h3>
                        </div>
                        <span className="rounded-full bg-[#E9DED0]/80 px-3.5 py-1.5 text-xs font-medium text-[#30231F]">
                          Service: {activeService.name}
                        </span>
                      </div>

                      <div className="grid gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                          <BookingCalendar
                            selectedDate={selectedDate}
                            onSelectDate={(iso) => {
                              setSelectedDate(iso);
                              setSelectedTimeSlot(null);
                              setStepNotice(null);
                            }}
                            viewYear={viewYear}
                            viewMonth={viewMonth}
                            onChangeMonth={(y, m) => {
                              setViewYear(y);
                              setViewMonth(m);
                            }}
                          />
                        </div>
                        <div className="lg:col-span-5">
                          <TimeSlotPicker
                            selectedDate={selectedDate}
                            selectedTimeId={selectedTimeSlot?.id ?? null}
                            onSelectTime={(slot) => {
                              setSelectedTimeSlot(slot);
                              setStepNotice(null);
                            }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="pb-5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B69A70]">
                          Step 04
                        </p>
                        <h3 className="mt-1 font-serif text-3xl text-[#30231F]">
                          Your Details
                        </h3>
                      </div>

                      <div className="grid gap-5 rounded-2xl border border-[#D9C2AE]/60 bg-white p-5 sm:grid-cols-2 sm:p-7">
                        <div>
                          <label
                            htmlFor="booking-full-name"
                            className="block text-xs font-medium uppercase tracking-[0.14em] text-[#30231F]"
                          >
                            Full Name <span className="text-[#B69A70]">*</span>
                          </label>
                          <input
                            id="booking-full-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                            }}
                            placeholder="e.g. Amaka Okafor"
                            className="mt-2 w-full rounded-xl border border-[#D9C2AE] bg-[#FAF8F5] px-4 py-3 text-sm text-[#30231F] placeholder:text-[#30231F]/35 focus:border-[#30231F] focus:bg-white focus:outline-none"
                          />
                          {errors.fullName && (
                            <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-whatsapp"
                            className="block text-xs font-medium uppercase tracking-[0.14em] text-[#30231F]"
                          >
                            WhatsApp Phone Number <span className="text-[#B69A70]">*</span>
                          </label>
                          <input
                            id="booking-whatsapp"
                            type="tel"
                            value={whatsappPhone}
                            onChange={(e) => {
                              setWhatsappPhone(e.target.value);
                              if (errors.whatsappPhone) {
                                setErrors((p) => ({ ...p, whatsappPhone: undefined }));
                              }
                            }}
                            placeholder="e.g. +234 800 000 0000"
                            className="mt-2 w-full rounded-xl border border-[#D9C2AE] bg-[#FAF8F5] px-4 py-3 text-sm text-[#30231F] placeholder:text-[#30231F]/35 focus:border-[#30231F] focus:bg-white focus:outline-none"
                          />
                          {errors.whatsappPhone && (
                            <p className="mt-1.5 text-xs text-red-700">{errors.whatsappPhone}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-email"
                            className="block text-xs font-medium uppercase tracking-[0.14em] text-[#30231F]"
                          >
                            Email Address <span className="text-[#30231F]/45">(Optional)</span>
                          </label>
                          <input
                            id="booking-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                            }}
                            placeholder="you@example.com"
                            className="mt-2 w-full rounded-xl border border-[#D9C2AE] bg-[#FAF8F5] px-4 py-3 text-sm text-[#30231F] placeholder:text-[#30231F]/35 focus:border-[#30231F] focus:bg-white focus:outline-none"
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-service-readonly"
                            className="block text-xs font-medium uppercase tracking-[0.14em] text-[#30231F]"
                          >
                            Selected Service &amp; Date
                          </label>
                          <input
                            id="booking-service-readonly"
                            type="text"
                            readOnly
                            value={`${activeService.name} — ${
                              selectedDate ? formatLagosDate(selectedDate) : ''
                            } · ${selectedTimeSlot?.label ?? ''}`}
                            className="mt-2 w-full rounded-xl border border-[#E9DED0] bg-[#E9DED0]/35 px-4 py-3 text-xs font-medium text-[#30231F]/80 focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="booking-notes"
                            className="block text-xs font-medium uppercase tracking-[0.14em] text-[#30231F]"
                          >
                            Additional Notes{' '}
                            <span className="text-[#30231F]/45">
                              (Optional — hair length, lace type, travel city, or inspiration)
                            </span>
                          </label>
                          <textarea
                            id="booking-notes"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Share any helpful details about your wig, braid length, or event date..."
                            className="mt-2 w-full rounded-xl border border-[#D9C2AE] bg-[#FAF8F5] px-4 py-3 text-sm text-[#30231F] placeholder:text-[#30231F]/35 focus:border-[#30231F] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && selectedDate && selectedTimeSlot && (
                    <motion.div
                      key="step-4"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.22 }}
                    >
                      <BookingSummary
                        service={activeService}
                        selectedDate={selectedDate}
                        selectedTimeLabel={selectedTimeSlot.label}
                        fullName={fullName}
                        whatsappPhone={whatsappPhone}
                        email={email}
                        notes={notes}
                        policyAccepted={policyAccepted}
                        onTogglePolicy={(accepted) => {
                          setPolicyAccepted(accepted);
                          if (accepted) setErrors((p) => ({ ...p, policy: undefined }));
                        }}
                        policyError={errors.policy}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Step Notice */}
                {stepNotice && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-[#B69A70] bg-[#E9DED0]/50 px-4 py-2.5 text-xs font-medium text-[#30231F]"
                  >
                    {stepNotice}
                  </p>
                )}

                {/* Navigation Controls */}
                <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#D9C2AE]/50 pt-6 sm:flex-row sm:items-center">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        onStepChange((step - 1) as BookingStep);
                        setStepNotice(null);
                      }}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D9C2AE] bg-white px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#30231F] transition-colors hover:bg-[#E9DED0]/60"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#30231F] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#B69A70] hover:text-[#30231F]"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmitRequest}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#30231F] px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] shadow-[0_12px_28px_rgba(48,35,31,0.16)] transition-colors hover:bg-[#B69A70] hover:text-[#30231F]"
                    >
                      Submit Booking Request
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
