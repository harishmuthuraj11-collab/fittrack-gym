import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  MapPin,
  Play,
  Trophy,
  Users,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_CONTACT,
  FITNESS_PROGRAMS,
  MEMBERSHIP_PLANS,
  SAMPLE_TESTIMONIALS,
  TRAINER_PROFILES,
  WHY_CHOOSE_BENEFITS,
} from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { StudioVideoModal } from '../components/StudioVideoModal.tsx';
import { ShaderBackground } from '../components/ui/shader-background.tsx';

interface HomePageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const activeTestimonial = SAMPLE_TESTIMONIALS[testimonialIndex];

  const renderBenefitIcon = (name: (typeof WHY_CHOOSE_BENEFITS)[number]['iconName']) => {
    switch (name) {
      case 'dumbbell':
        return <Dumbbell className="h-6 w-6 text-[#FF8500] shrink-0" aria-hidden="true" />;
      case 'activity':
        return <Activity className="h-6 w-6 text-[#FF8500] shrink-0" aria-hidden="true" />;
      case 'trophy':
        return <Trophy className="h-6 w-6 text-[#FF8500] shrink-0" aria-hidden="true" />;
      case 'users':
        return <Users className="h-6 w-6 text-[#FF8500] shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION (Aligned to Reference Visual & Brand Identity) */}
      <section className="relative overflow-hidden bg-[#0D0D0D]">
        <ShaderBackground intensity="subtle" />

        {/* Right-side hero gym photography with dark gradient scrim for crisp legibility */}
        <div className="pointer-events-none absolute inset-0">
          <div className="relative h-full w-full lg:ml-auto lg:w-[68%]">
            <SafeImage
              src={BRAND_ASSETS.heroBackground}
              alt="Personal trainer guiding a client performing dumbbell shoulder press at FitTrack studio"
              loading="eager"
              className="h-full w-full object-cover object-center opacity-55 lg:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/50" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 lg:px-8 lg:pt-24 lg:pb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.28em] text-[#BDBDBD] sm:text-sm">
              {BUSINESS_CONTACT.tagline}
            </p>

            <h1 className="mt-4 font-display text-5xl font-bold italic leading-[0.98] tracking-tight text-[#F5F5F5] text-balance sm:text-6xl lg:text-7xl">
              Your Fitness
              <span className="mt-1 block text-[#FF8500]">Our Priority</span>
            </h1>

            {/* Signature curved orange underline accent from reference */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 18"
              className="mt-2 h-3.5 w-64 sm:w-80 text-[#FF8500]"
              fill="none"
            >
              <path
                d="M2 14C92 3 236 2 358 10"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#BDBDBD] sm:text-lg">
              Get stronger, healthier and more confident with FitTrack – Your Personal
              Training Studio.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/book-trial')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FF8500] px-7 py-3 text-base font-bold text-[#0D0D0D] shadow-lg transition-colors duration-150 hover:bg-[#FFAA00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAA00] cursor-pointer"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#303030] bg-[#171717]/90 px-6 py-3 text-base font-semibold text-[#F5F5F5] transition-colors duration-150 hover:border-[#FF8500] hover:text-[#FFAA00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#FF8500] text-[#FF8500]">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                <span>Watch Video</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#BDBDBD]">
              <MapPin className="h-4 w-4 text-[#FF8500]" aria-hidden="true" />
              <span>Flagship Studio: Peelamedu, Avinashi Road, Coimbatore</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('/schedule')}
                className="font-semibold text-[#FFAA00] hover:underline cursor-pointer"
              >
                View Weekly Class Schedule
              </button>
            </div>
          </div>

          {/* 2. WHY CHOOSE FITTRACK BAR (4 Key Benefits anchored below Hero Split) */}
          <div className="mt-14 rounded-2xl border border-[#303030] bg-[#171717]/95 backdrop-blur-sm">
            <div className="grid grid-cols-1 divide-y divide-[#303030] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {WHY_CHOOSE_BENEFITS.map((benefit) => (
                <div key={benefit.id} className="flex items-start gap-4 p-5 sm:p-6">
                  <div className="mt-0.5 rounded-lg bg-[#0D0D0D] p-2.5 border border-[#303030]">
                    {renderBenefitIcon(benefit.iconName)}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#F5F5F5]">{benefit.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#BDBDBD]">
                      {benefit.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle bottom orange wave rule matching reference */}
        <div className="h-1 w-full bg-gradient-to-r from-[#0D0D0D] via-[#FF8500] to-[#FFAA00]" />
      </section>

      {/* 3. ABOUT SECTION */}
      <section className="border-b border-[#303030] bg-[#0D0D0D] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
              About FitTrack Studio
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-4xl">
              A Boutique Fitness Studio Built Around Personal Results
            </h2>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              FitTrack Gym &amp; Personal Training Studio helps busy professionals, first-time
              lifters, and dedicated athletes across Coimbatore achieve healthier lifestyles
              through structured coaching, personalized fitness programs, and sustainable
              nutrition guidance.
            </p>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              With our flagship studio near Prozone Mall in Peelamedu and two expanding branches,
              every visitor can experience our coaching standards firsthand with a{' '}
              <strong className="font-semibold text-[#F5F5F5]">FREE 7-day gym trial</strong>.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#303030] bg-[#171717] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
              >
                <span>Our Studio Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/locations')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-[#FF8500] hover:text-[#FFAA00] cursor-pointer"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Explore 3 Locations</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]">
              <SafeImage
                src="/assets/aistudio/pexels-totalshape-6046983_d6fb37bf.jpg"
                alt="FitTrack squat racks, benches, and Olympic lifting area"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="grid grid-cols-3 divide-x divide-[#303030] border-t border-[#303030] bg-[#171717] text-center">
                <div className="p-4">
                  <div className="font-display text-2xl font-bold text-[#FF8500] tabular-nums">
                    3
                  </div>
                  <div className="mt-0.5 text-xs text-[#BDBDBD]">Studio Branches</div>
                </div>
                <div className="p-4">
                  <div className="font-display text-2xl font-bold text-[#FF8500] tabular-nums">
                    6
                  </div>
                  <div className="mt-0.5 text-xs text-[#BDBDBD]">Core Programs</div>
                </div>
                <div className="p-4">
                  <div className="font-display text-2xl font-bold text-[#FF8500] tabular-nums">
                    7 Days
                  </div>
                  <div className="mt-0.5 text-xs text-[#BDBDBD]">Free Gym Trial</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROGRAMS SECTION */}
      <section className="border-b border-[#303030] bg-[#171717]/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
                Training Programs
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-4xl">
                Programs Designed Around Your Goals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/schedule')}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-[#303030] bg-[#171717] px-4 py-2 text-sm font-semibold text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] sm:self-auto cursor-pointer"
            >
              <span>View Class Timetable</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FITNESS_PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#171717] transition-colors duration-150 hover:border-[#FF8500]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D]">
                  <SafeImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#FFAA00]">{program.sessionFormat}</p>
                    <h3 className="mt-1.5 text-xl font-bold text-[#F5F5F5]">{program.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                      {program.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#303030]">
                    <a
                      href={`/programs?focus=${program.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/programs', `?focus=${program.slug}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8500] hover:text-[#FFAA00]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED TRAINERS SECTION */}
      <section className="border-b border-[#303030] bg-[#0D0D0D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
                Coaching Team
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-4xl">
                Featured Personal Trainers
              </h2>
              <p className="mt-2 text-sm text-[#BDBDBD]">
                Sample trainer profiles shown below are clearly marked placeholders pending
                final FitTrack staff details.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/trainers')}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-[#303030] bg-[#171717] px-4 py-2 text-sm font-semibold text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] sm:self-auto cursor-pointer"
            >
              <span>All Trainers</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINER_PROFILES.map((trainer) => (
              <article
                key={trainer.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#0D0D0D]">
                  <SafeImage
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[#FFAA00]">
                      {trainer.specialties.slice(0, 2).join(' · ')}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#F5F5F5]">{trainer.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#BDBDBD]">
                      {trainer.shortBio}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#303030]">
                    <a
                      href={`/trainers?trainer=${trainer.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/trainers', `?trainer=${trainer.id}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8500] hover:text-[#FFAA00]"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEMBERSHIP PREVIEW SECTION */}
      <section className="border-b border-[#303030] bg-[#171717]/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
              Membership Plans
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-4xl">
              Flexible Plans for Every Training Style
            </h2>
            <p className="mt-2 text-sm text-[#BDBDBD]">
              Monthly rates below are placeholders until final commercial pricing is confirmed by
              FitTrack. Start with a free 7-day trial first.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                  plan.recommended
                    ? 'border-[#FF8500] bg-[#171717]'
                    : 'border-[#303030] bg-[#171717]/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-wide text-[#F5F5F5]">
                      {plan.name}
                    </h3>
                    {plan.recommended && (
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#FF8500]">
                        Recommended
                      </span>
                    )}
                  </div>
                  <div className="mt-4 text-2xl font-bold text-[#FFAA00] tabular-nums">
                    {plan.pricePlaceholder}
                  </div>
                  <p className="mt-1 text-xs text-[#BDBDBD]">{plan.billingNote}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">{plan.summary}</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-[#F5F5F5]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('/book-trial', `?program=${encodeURIComponent(plan.name + ' Membership Trial')}`)}
                    className={`min-h-[44px] w-full rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      plan.recommended
                        ? 'bg-[#FF8500] text-[#0D0D0D] hover:bg-[#FFAA00]'
                        : 'border border-[#303030] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8500] hover:text-[#FFAA00] cursor-pointer"
            >
              <span>Compare Full Membership Features</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS CAROUSEL SECTION */}
      <section className="border-b border-[#303030] bg-[#0D0D0D] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
              Member Stories
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Community Experiences
            </h2>
            <p className="mt-1 text-xs text-[#BDBDBD]">
              Sample placeholder testimonials — marked for replacement with verified FitTrack
              member reviews.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[#303030] bg-[#171717] p-6 sm:p-10">
            <blockquote className="text-base leading-relaxed text-[#F5F5F5] sm:text-lg">
              “{activeTestimonial.quote}”
            </blockquote>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#303030] pt-5 sm:flex-row sm:items-center">
              <div>
                <div className="font-semibold text-[#F5F5F5]">
                  {activeTestimonial.memberName}
                </div>
                <div className="mt-0.5 text-xs text-[#BDBDBD]">
                  {activeTestimonial.programTag} · {activeTestimonial.branchName}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIndex((prev) =>
                      prev === 0 ? SAMPLE_TESTIMONIALS.length - 1 : prev - 1
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#303030] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="px-2 text-xs text-[#BDBDBD] tabular-nums">
                  {testimonialIndex + 1} / {SAMPLE_TESTIMONIALS.length}
                </span>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#303030] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION (With Subtle Black & Orange Shader Background) */}
      <section className="relative overflow-hidden bg-[#0D0D0D] py-20">
        <ShaderBackground intensity="promotional" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FFAA00]">
            Free 7-Day Gym Trial
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] text-balance sm:text-5xl">
            Ready to Transform Your Life?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#BDBDBD] sm:text-lg">
            Start your fitness journey with a FREE 7-day trial.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/book-trial')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#FF8500] px-8 py-3.5 text-base font-bold text-[#0D0D0D] shadow-lg transition-colors hover:bg-[#FFAA00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAA00] cursor-pointer"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              <span>Claim Your Free Trial</span>
            </button>
          </div>
        </div>
      </section>

      <StudioVideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        onBookTrial={() => onNavigate('/book-trial')}
      />
    </div>
  );
}
