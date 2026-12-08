import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BUSINESS_CONTACT,
  FITNESS_PROGRAMS,
  GYM_LOCATIONS,
  PREFERRED_TIME_SLOTS,
} from '../data/fittrackData.ts';
import type { BookingFormValues, BookingType, PageRoute } from '../types/fittrack.ts';
import { validateBookingForm } from '../utils/validation.ts';

interface BookTrialPageProps {
  initialParams?: URLSearchParams;
  onNavigate: (path: PageRoute, query?: string) => void;
}

interface BookingSuccessResponse {
  referenceCode: string;
  bookingType: BookingType;
  preferredLocation: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookTrialPage({ initialParams, onNavigate }: BookTrialPageProps) {
  const [form, setForm] = useState<BookingFormValues>({
    fullName: '',
    email: '',
    mobile: '',
    preferredLocation: GYM_LOCATIONS[0].name,
    interestedProgram: FITNESS_PROGRAMS[0].title,
    preferredDate: getTodayDateString(),
    preferredTime: PREFERRED_TIME_SLOTS[0],
    bookingType: 'Free 7-Day Trial',
    message: '',
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof BookingFormValues, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<BookingSuccessResponse | null>(null);

  useEffect(() => {
    if (!initialParams) return;
    const programParam = initialParams.get('program');
    const locationParam = initialParams.get('location');
    const typeParam = initialParams.get('type');

    setForm((prev) => ({
      ...prev,
      interestedProgram: programParam || prev.interestedProgram,
      preferredLocation: locationParam || prev.preferredLocation,
      bookingType:
        typeParam === 'Personal Training Consultation'
          ? 'Personal Training Consultation'
          : prev.bookingType,
    }));
  }, [initialParams]);

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors = validateBookingForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('Please fix the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as Partial<BookingSuccessResponse> & {
        error?: string;
        fieldErrors?: Partial<Record<keyof BookingFormValues, string>>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || 'We could not complete your booking. Please try again.'
        );
        return;
      }

      if (!payload.referenceCode) {
        setSubmitError('Unexpected server response. Please contact studio support.');
        return;
      }

      setSuccessData(payload as BookingSuccessResponse);
    } catch {
      setSubmitError(
        'Network error while saving your booking. Please check your connection or call +91 98765 43210.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForAnother = () => {
    setSuccessData(null);
    setSubmitError(null);
    setFieldErrors({});
    setForm((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      mobile: '',
      message: '',
    }));
  };

  const programChoices = [
    ...FITNESS_PROGRAMS.map((p) => p.title),
    'BASIC Membership Trial',
    'PREMIUM Membership Trial',
    'ELITE Membership Trial',
  ];
  if (!programChoices.includes(form.interestedProgram)) {
    programChoices.unshift(form.interestedProgram);
  }

  return (
    <div className="bg-[#0D0D0D] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
                Start Today
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-5xl">
                Book Your Free 7-Day Trial or Consultation
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
                Experience FitTrack coaching, group classes, and equipment firsthand across
                seven consecutive days, or schedule a 1-on-1 Personal Training Consultation.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#303030] bg-[#171717] p-6">
              <h2 className="text-base font-bold text-[#F5F5F5]">What Happens Next</h2>
              <ul className="space-y-3 text-sm text-[#BDBDBD]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                    aria-hidden="true"
                  />
                  <span>
                    Instant booking reference generated and sent directly to our studio desk.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                    aria-hidden="true"
                  />
                  <span>
                    Our FitTrack coordinator confirms your slot by phone or email for your
                    chosen branch.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                    aria-hidden="true"
                  />
                  <span>
                    Arrive 10 minutes early for your studio orientation and goal check-in.
                  </span>
                </li>
              </ul>

              <div className="border-t border-[#303030] pt-4 text-xs text-[#BDBDBD] space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.flagshipAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#FF8500]" aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.mobileHref} className="hover:text-[#F5F5F5]">
                    {BUSINESS_CONTACT.mobile}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#303030] bg-[#171717]/70 p-4 text-xs text-[#BDBDBD]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FFAA00]"
                aria-hidden="true"
              />
              <span>
                No credit card or online payment is required for your Free 7-Day Trial. Your
                details are used strictly by FitTrack staff to schedule your visit.
              </span>
            </div>
          </div>

          {/* Right Column: Validated Booking Form */}
          <div className="lg:col-span-7">
            {successData ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[#FF8500] bg-[#171717] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 text-[#FF8500]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest">
                      Booking Confirmed
                    </p>
                    <h2 className="text-2xl font-bold text-[#F5F5F5]">
                      We&apos;ve Reserved Your Request
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">
                  {successData.message}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#303030] bg-[#0D0D0D] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#BDBDBD]">Reference Code</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#FFAA00] tabular-nums">
                      {successData.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#BDBDBD]">Booking Type</dt>
                    <dd className="mt-0.5 font-semibold text-[#F5F5F5]">
                      {successData.bookingType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#BDBDBD]">Studio Location</dt>
                    <dd className="mt-0.5 font-semibold text-[#F5F5F5]">
                      {successData.preferredLocation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#BDBDBD]">Preferred Date &amp; Time</dt>
                    <dd className="mt-0.5 font-semibold text-[#F5F5F5] tabular-nums">
                      {successData.preferredDate} · {successData.preferredTime}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/schedule')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF8500] px-5 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
                  >
                    <span>Browse Class Schedule</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetForAnother}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#303030] bg-[#0D0D0D] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] hover:border-[#FF8500] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#303030] bg-[#171717] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#303030] pb-4">
                  <h2 className="font-display text-2xl font-bold text-[#F5F5F5]">
                    Trial &amp; Consultation Form
                  </h2>
                  <span className="text-xs text-[#BDBDBD]">* Required fields</span>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/60 bg-red-950/40 p-4 text-sm text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="mt-6 space-y-5">
                  {/* Booking Type Selector */}
                  <fieldset>
                    <legend className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]">
                      Booking Type *
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(
                        [
                          'Free 7-Day Trial',
                          'Personal Training Consultation',
                        ] as BookingType[]
                      ).map((typeOption) => {
                        const selected = form.bookingType === typeOption;
                        return (
                          <label
                            key={typeOption}
                            className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                              selected
                                ? 'border-[#FF8500] bg-[#FF8500]/10 text-[#F5F5F5]'
                                : 'border-[#303030] bg-[#0D0D0D] text-[#BDBDBD] hover:border-[#FF8500]/60'
                            }`}
                          >
                            <input
                              type="radio"
                              name="bookingType"
                              value={typeOption}
                              checked={selected}
                              onChange={() => updateField('bookingType', typeOption)}
                              className="h-4 w-4 accent-[#FF8500]"
                            />
                            <span>{typeOption}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-full-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g. Karthik Subramanian"
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(fieldErrors.email)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="booking-mobile"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="booking-mobile"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.mobile}
                        onChange={(e) => updateField('mobile', e.target.value)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(fieldErrors.mobile)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
                      />
                      {fieldErrors.mobile && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.mobile}</p>
                      )}
                    </div>

                    {/* Preferred Gym Location */}
                    <div>
                      <label
                        htmlFor="booking-location"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Preferred Gym Location *
                      </label>
                      <select
                        id="booking-location"
                        required
                        value={form.preferredLocation}
                        onChange={(e) => updateField('preferredLocation', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.preferredLocation)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#FF8500] focus:outline-none"
                      >
                        {GYM_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.preferredLocation && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {fieldErrors.preferredLocation}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Interested Program */}
                  <div>
                    <label
                      htmlFor="booking-program"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                    >
                      Interested Program *
                    </label>
                    <select
                      id="booking-program"
                      required
                      value={form.interestedProgram}
                      onChange={(e) => updateField('interestedProgram', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.interestedProgram)}
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#FF8500] focus:outline-none"
                    >
                      {programChoices.map((choice) => (
                        <option key={choice} value={choice}>
                          {choice}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.interestedProgram && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.interestedProgram}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={getTodayDateString()}
                        value={form.preferredDate}
                        onChange={(e) => updateField('preferredDate', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.preferredDate)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#FF8500] focus:outline-none"
                      />
                      {fieldErrors.preferredDate && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {fieldErrors.preferredDate}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Preferred Time *
                      </label>
                      <select
                        id="booking-time"
                        required
                        value={form.preferredTime}
                        onChange={(e) => updateField('preferredTime', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.preferredTime)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#FF8500] focus:outline-none"
                      >
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.preferredTime && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {fieldErrors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                    >
                      Additional Message (Optional)
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Share your fitness goals, experience level, or questions for our trainers..."
                      className="mt-2 w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#FF8500] px-6 py-3 text-base font-bold text-[#0D0D0D] transition-colors hover:bg-[#FFAA00] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        <span>Submitting Booking...</span>
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                        <span>Confirm {form.bookingType}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
