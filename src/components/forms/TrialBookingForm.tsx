import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CalendarCheck, CheckCircle2, Loader2 } from 'lucide-react';
import {
  FITNESS_PROGRAMS,
  GYM_LOCATIONS,
  PREFERRED_TIME_SLOTS,
} from '@/data/fittrackData.ts';
import type { BookingFormValues, BookingType } from '@/types/fittrack.ts';
import { validateBookingForm } from '@/utils/validation.ts';

export interface BookingInitialValues {
  program?: string;
  location?: string;
  bookingType?: BookingType;
  trainerName?: string;
}

interface TrialBookingFormProps {
  initialValues?: BookingInitialValues;
  onSuccessExploreSchedule?: () => void;
  compact?: boolean;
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

export function TrialBookingForm({
  initialValues,
  onSuccessExploreSchedule,
  compact = false,
}: TrialBookingFormProps) {
  const [form, setForm] = useState<BookingFormValues>({
    fullName: '',
    email: '',
    mobile: '',
    preferredLocation: initialValues?.location || GYM_LOCATIONS[0].name,
    interestedProgram: initialValues?.program || FITNESS_PROGRAMS[0].title,
    preferredDate: getTodayDateString(),
    preferredTime: PREFERRED_TIME_SLOTS[0],
    bookingType: initialValues?.bookingType || 'Free Trial',
    message: initialValues?.trainerName
      ? `Requesting a session with ${initialValues.trainerName}.`
      : '',
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof BookingFormValues, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<BookingSuccessResponse | null>(null);

  useEffect(() => {
    if (!initialValues) return;
    setForm((prev) => ({
      ...prev,
      interestedProgram: initialValues.program || prev.interestedProgram,
      preferredLocation: initialValues.location || prev.preferredLocation,
      bookingType: initialValues.bookingType || prev.bookingType,
      message: initialValues.trainerName
        ? `Requesting a session with ${initialValues.trainerName}.`
        : prev.message,
    }));
  }, [initialValues]);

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
        'Network error while saving your booking. Please check your connection or call +91 8023634512.'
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
    'Basic Membership Trial',
    'Premium Membership Trial',
    'Elite Membership Trial',
  ];
  if (!programChoices.includes(form.interestedProgram)) {
    programChoices.unshift(form.interestedProgram);
  }

  if (successData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#FF5722] bg-[#181818] p-6 sm:p-8"
      >
        <div className="flex items-center gap-3 text-[#FF5722]">
          <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Booking Confirmed
            </p>
            <h2 className="text-2xl font-bold text-white">
              We&apos;ve Reserved Your Request
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">
          {successData.message}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#333333] bg-[#101010] p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#BDBDBD]">Reference Code</dt>
            <dd className="mt-0.5 font-mono font-semibold text-[#FF8A00] tabular-nums">
              {successData.referenceCode}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#BDBDBD]">Booking Type</dt>
            <dd className="mt-0.5 font-semibold text-white">{successData.bookingType}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#BDBDBD]">Studio Location</dt>
            <dd className="mt-0.5 font-semibold text-white">
              {successData.preferredLocation}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#BDBDBD]">Preferred Date &amp; Time</dt>
            <dd className="mt-0.5 font-semibold text-white tabular-nums">
              {successData.preferredDate} · {successData.preferredTime}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {onSuccessExploreSchedule && (
            <button
              type="button"
              onClick={onSuccessExploreSchedule}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF5722] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#FF8A00] cursor-pointer"
            >
              <span>Browse Class Schedule</span>
            </button>
          )}
          <button
            type="button"
            onClick={resetForAnother}
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#333333] bg-[#101010] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#FF5722] cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        compact
          ? 'space-y-4'
          : 'rounded-2xl border border-[#333333] bg-[#181818] p-6 sm:p-8'
      }
    >
      {!compact && (
        <div className="flex items-center justify-between gap-2 border-b border-[#333333] pb-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Free Trial &amp; Coaching Booking
          </h2>
          <span className="text-xs text-[#BDBDBD]">* Required fields</span>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/60 bg-red-950/40 p-3.5 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className={compact ? 'space-y-4' : 'mt-6 space-y-5'}>
        <fieldset>
          <legend className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]">
            Booking Type *
          </legend>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(['Free Trial', 'Personal Training Consultation'] as BookingType[]).map(
              (typeOption) => {
                const selected = form.bookingType === typeOption;
                return (
                  <label
                    key={typeOption}
                    className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      selected
                        ? 'border-[#FF5722] bg-[#FF5722]/15 text-white'
                        : 'border-[#333333] bg-[#101010] text-[#BDBDBD] hover:border-[#FF5722]/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="bookingType"
                      value={typeOption}
                      checked={selected}
                      onChange={() => updateField('bookingType', typeOption)}
                      className="h-4 w-4 accent-[#FF5722]"
                    />
                    <span>{typeOption}</span>
                  </label>
                );
              }
            )}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-mobile"
              className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
            >
              Phone Number *
            </label>
            <input
              id="booking-mobile"
              type="tel"
              required
              autoComplete="tel"
              value={form.mobile}
              onChange={(e) => updateField('mobile', e.target.value)}
              placeholder="+91 8023634512"
              aria-invalid={Boolean(fieldErrors.mobile)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
            />
            {fieldErrors.mobile && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.mobile}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-program"
              className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
            >
              Preferred Training Program *
            </label>
            <select
              id="booking-program"
              required
              value={form.interestedProgram}
              onChange={(e) => updateField('interestedProgram', e.target.value)}
              aria-invalid={Boolean(fieldErrors.interestedProgram)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF5722] focus:outline-none"
            >
              {programChoices.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
            {fieldErrors.interestedProgram && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.interestedProgram}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF5722] focus:outline-none"
            />
            {fieldErrors.preferredDate && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.preferredDate}</p>
            )}
          </div>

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
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF5722] focus:outline-none"
            >
              {PREFERRED_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {fieldErrors.preferredTime && (
              <p className="mt-1 text-xs text-red-400">{fieldErrors.preferredTime}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-location"
            className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
          >
            Preferred Location *
          </label>
          <select
            id="booking-location"
            required
            value={form.preferredLocation}
            onChange={(e) => updateField('preferredLocation', e.target.value)}
            aria-invalid={Boolean(fieldErrors.preferredLocation)}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF5722] focus:outline-none"
          >
            {GYM_LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.name}>
                {loc.name}
              </option>
            ))}
          </select>
          {fieldErrors.preferredLocation && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.preferredLocation}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
          >
            Additional Message (Optional)
          </label>
          <textarea
            id="booking-message"
            rows={compact ? 2 : 3}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Share your fitness goals, experience level, or questions for our coaches..."
            className="mt-1.5 w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-6 py-3 text-base font-bold text-white shadow-lg shadow-[#FF5722]/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Submitting Booking...</span>
            </>
          ) : (
            <>
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              <span>Book Free Trial</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
