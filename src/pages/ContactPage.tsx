import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_CONTACT, GYM_LOCATIONS } from '../data/fittrackData.ts';
import type { ContactFormValues, PageRoute } from '../types/fittrack.ts';
import { validateContactForm } from '../utils/validation.ts';
import { GoogleStudioMap } from '../components/GoogleStudioMap.tsx';

interface ContactPageProps {
  initialSubject?: string | null;
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function ContactPage({ initialSubject, onNavigate }: ContactPageProps) {
  const flagship = GYM_LOCATIONS[0];
  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    subject: initialSubject || '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRef, setSuccessRef] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setForm((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: string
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

    const errors = validateContactForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('Please fix the highlighted fields before sending your message.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        referenceCode?: string;
        message?: string;
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setSubmitError(
          payload.error || 'Unable to send your message right now. Please try again.'
        );
        return;
      }

      if (!payload.referenceCode) {
        setSubmitError('Unexpected server response. Please try calling +91 98765 43210.');
        return;
      }

      setSuccessRef(payload.referenceCode);
      setSuccessMessage(
        payload.message || 'Your message has been delivered to FitTrack Coimbatore.'
      );
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setSubmitError(
        'Network error while sending your message. Please call +91 98765 43210.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
            Contact FitTrack
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Get in Touch With Our Coimbatore Studio
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Have questions about class timings, personal training, or membership plans? Send us
            a message or visit our Peelamedu flagship studio.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Contact Info + Google Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#303030] bg-[#171717] p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#F5F5F5]">Direct Contact Details</h2>

              <div className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8500]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Mobile</div>
                  <a
                    href={BUSINESS_CONTACT.mobileHref}
                    className="font-semibold text-[#F5F5F5] hover:text-[#FF8500]"
                  >
                    {BUSINESS_CONTACT.mobile}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8500]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Email</div>
                  <a
                    href={BUSINESS_CONTACT.emailHref}
                    className="break-all font-semibold text-[#F5F5F5] hover:text-[#FF8500]"
                  >
                    {BUSINESS_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8500]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Flagship Studio Address</div>
                  <p className="mt-0.5 leading-relaxed text-[#F5F5F5]">
                    {BUSINESS_CONTACT.flagshipAddress}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={flagship.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF8500] px-4 py-2 text-xs font-bold text-[#0D0D0D] hover:bg-[#FFAA00]"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/locations')}
                  className="inline-flex min-h-[42px] items-center rounded-full border border-[#303030] bg-[#0D0D0D] px-4 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FF8500] cursor-pointer"
                >
                  View All 3 Branches
                </button>
              </div>
            </div>

            <GoogleStudioMap branch={flagship} heightClass="h-[300px]" />
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            {successRef ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[#FF8500] bg-[#171717] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 text-[#FF8500]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest">
                      Inquiry Sent
                    </p>
                    <h2 className="text-2xl font-bold text-[#F5F5F5]">
                      Thank You for Contacting FitTrack
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#BDBDBD]">{successMessage}</p>
                <p className="mt-3 text-sm text-[#F5F5F5]">
                  Reference Code:{' '}
                  <span className="font-mono font-semibold text-[#FFAA00]">{successRef}</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessRef(null);
                    setSuccessMessage(null);
                  }}
                  className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#FF8500] px-5 py-2.5 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#303030] bg-[#171717] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#303030] pb-4">
                  <h2 className="font-display text-2xl font-bold text-[#F5F5F5]">
                    Send a Message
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
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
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
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => updateField('subject', e.target.value)}
                        placeholder="e.g. Personal training schedule enquiry"
                        aria-invalid={Boolean(fieldErrors.subject)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#303030] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#BDBDBD]/50 focus:border-[#FF8500] focus:outline-none"
                      />
                      {fieldErrors.subject && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="How can our studio team help you?"
                      aria-invalid={Boolean(fieldErrors.message)}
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
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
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
