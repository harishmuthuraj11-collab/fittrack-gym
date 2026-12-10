import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  KeyRound,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { BUSINESS_CONTACT, GYM_LOCATIONS } from '@/data/fittrackData.ts';
import type { ContactFormValues, PageRoute } from '@/types/fittrack.ts';
import { validateContactForm } from '@/utils/validation.ts';
import { GoogleStudioMap } from '@/components/GoogleStudioMap.tsx';

interface ContactPageProps {
  initialSubject?: string | null;
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function ContactPage({ initialSubject }: ContactPageProps) {
  const flagship = GYM_LOCATIONS[0];
  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    preferredLocation: flagship.name,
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

  const updateField = <K extends keyof ContactFormValues>(field: K, value: string) => {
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
      setSubmitError('Please fix the highlighted fields before sending your enquiry.');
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
        setSubmitError('Unexpected server response. Please call +91 8023634512.');
        return;
      }

      setSuccessRef(payload.referenceCode);
      setSuccessMessage(
        payload.message || 'Your enquiry has been delivered to FitTrack Coimbatore.'
      );
      setForm({
        name: '',
        email: '',
        phone: '',
        preferredLocation: flagship.name,
        subject: '',
        message: '',
      });
    } catch {
      setSubmitError(
        'Network error while sending your message. Please call +91 8023634512.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
            Contact &amp; Location
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Visit or Contact FitTrack Coimbatore
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Reach out for memberships, class timings, personal training, or studio tours
            opposite Prozone Mall on Avinashi Road.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Info + Map + Quick Actions */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#333333] bg-[#202020] p-6 space-y-5">
              <h2 className="text-lg font-bold text-white">Studio Contact &amp; Hours</h2>

              <div className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5722]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Phone</div>
                  <a
                    href={BUSINESS_CONTACT.mobileHref}
                    className="font-semibold text-white hover:text-[#FF8A00]"
                  >
                    {BUSINESS_CONTACT.mobile}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5722]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Email</div>
                  <a
                    href={BUSINESS_CONTACT.emailHref}
                    className="break-all font-semibold text-white hover:text-[#FF8A00]"
                  >
                    {BUSINESS_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5722]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Studio Address</div>
                  <p className="mt-0.5 leading-relaxed text-white">
                    {BUSINESS_CONTACT.flagshipAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5722]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Operating Hours</div>
                  <p className="mt-0.5 font-medium text-white">
                    {BUSINESS_CONTACT.operatingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A00]" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[#BDBDBD]">Access &amp; Parking</div>
                  <p className="mt-0.5 text-xs text-white">
                    {BUSINESS_CONTACT.accessAndParking}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONTACT.mobileHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#FF5722] px-4 py-2 text-xs font-bold text-white hover:bg-[#FF8A00]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Studio</span>
                </a>
                <a
                  href={BUSINESS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#333333] bg-[#181818] px-4 py-2 text-xs font-bold text-white hover:border-[#FF5722] hover:text-[#FF8A00]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={flagship.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#333333] bg-[#101010] px-4 py-2 text-xs font-semibold text-white hover:border-[#FF5722] sm:col-span-2"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 border-t border-[#333333] pt-4 text-xs">
                <a
                  href={BUSINESS_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#BDBDBD] hover:text-[#FF8A00]"
                >
                  <Instagram className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BUSINESS_CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#BDBDBD] hover:text-[#FF8A00]"
                >
                  <Youtube className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>

            <GoogleStudioMap branch={flagship} heightClass="h-[340px]" />
          </div>

          {/* Right Column: Validated Contact Enquiry Form */}
          <div className="lg:col-span-7">
            {successRef ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[#FF5722] bg-[#181818] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 text-[#FF5722]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
                      Enquiry Saved
                    </p>
                    <h2 className="text-2xl font-bold text-white">
                      Thank You for Contacting FitTrack
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#BDBDBD]">{successMessage}</p>
                <p className="mt-3 text-sm text-white">
                  Reference Code:{' '}
                  <span className="font-mono font-semibold text-[#FF8A00]">{successRef}</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessRef(null);
                    setSuccessMessage(null);
                  }}
                  className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#333333] bg-[#181818] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#333333] pb-4">
                  <h2 className="font-display text-2xl font-bold text-white">
                    Contact Enquiry Form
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
                        Full Name *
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
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.name}</p>
                      )}
                    </div>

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
                        placeholder="+91 8023634512"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Email Address *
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
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-location"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]"
                      >
                        Preferred Location *
                      </label>
                      <select
                        id="contact-location"
                        required
                        value={form.preferredLocation}
                        onChange={(e) => updateField('preferredLocation', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.preferredLocation)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white focus:border-[#FF5722] focus:outline-none"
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
                      className="mt-2 w-full rounded-lg border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-sm text-white placeholder:text-[#BDBDBD]/50 focus:border-[#FF5722] focus:outline-none"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-6 py-3 text-base font-bold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        <span>Sending Enquiry...</span>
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
