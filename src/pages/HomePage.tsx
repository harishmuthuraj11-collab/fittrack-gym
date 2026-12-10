import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Dumbbell,
  HeartPulse,
  MapPin,
  Play,
  Smartphone,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import {
  APP_TRACKING_METRICS,
  BRAND_ASSETS,
  BUSINESS_CONTACT,
  FITNESS_PROGRAMS,
  GYM_STATS,
  HYBRID_MODEL_PILLARS,
  MEMBERSHIP_PLANS,
  SAMPLE_TESTIMONIALS,
  TRAINER_PROFILES,
  WHY_CHOOSE_BENEFITS,
} from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import { SafeImage } from '@/components/SafeImage.tsx';
import { StudioVideoModal } from '@/components/StudioVideoModal.tsx';
import { ShaderBackground } from '@/components/ui/shader-background.tsx';
import { AnimatedCounter } from '@/components/ui/animated-counter.tsx';
import WovenGlassButton from '@/components/ui/woven-glass-button';

interface HomePageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: (program?: string, trainerName?: string) => void;
}

export function HomePage({ onNavigate, onOpenBookModal }: HomePageProps) {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const activeTestimonial = SAMPLE_TESTIMONIALS[testimonialIndex];

  const renderBenefitIcon = (name: (typeof WHY_CHOOSE_BENEFITS)[number]['iconName']) => {
    switch (name) {
      case 'dumbbell':
        return <Dumbbell className="h-6 w-6 text-[#FF5722] shrink-0" aria-hidden="true" />;
      case 'activity':
        return <Activity className="h-6 w-6 text-[#FF5722] shrink-0" aria-hidden="true" />;
      case 'trophy':
        return <Trophy className="h-6 w-6 text-[#FF5722] shrink-0" aria-hidden="true" />;
      case 'users':
        return <Users className="h-6 w-6 text-[#FF5722] shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101010]">
        <ShaderBackground intensity="subtle" />

        {/* Right-side hero training photograph with gradient scrims */}
        <div className="pointer-events-none absolute inset-0">
          <div className="relative h-full w-full lg:ml-auto lg:w-[68%]">
            <SafeImage
              src={BRAND_ASSETS.heroBackground}
              alt="FitTrack personal trainer guiding a member performing incline dumbbell shoulder press"
              loading="eager"
              className="h-full w-full object-cover object-center opacity-50 lg:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/85 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-[#101010]/55" />
          </div>
        </div>

        {/* Subtle wall motto watermark on right matching reference feel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-8 z-0 hidden xl:block text-right font-display text-4xl font-extrabold uppercase italic leading-none tracking-tight text-white/[0.08] select-none"
        >
          <div>NO</div>
          <div>EXCUSES</div>
          <div>JUST</div>
          <div className="text-[#FF5722]/20">RESULTS</div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-20 lg:pb-16">
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.28em] text-[#BDBDBD] sm:text-sm">
              {BUSINESS_CONTACT.eyebrow}
            </p>

            <h1 className="mt-4 font-display text-5xl font-extrabold italic leading-[0.98] tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
              Your Fitness,
              <span className="mt-1 block bg-gradient-to-r from-[#FF5722] to-[#FF8A00] bg-clip-text text-transparent">
                Our Priority
              </span>
            </h1>

            {/* Signature curved orange underline accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 18"
              className="mt-2 h-3.5 w-64 sm:w-80 text-[#FF5722]"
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
                onClick={() => onOpenBookModal()}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-7 py-3 text-base font-bold text-white shadow-lg shadow-[#FF5722]/30 transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] cursor-pointer"
              >
                <span>Book Free Trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-[#333333] bg-[#181818]/90 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:border-[#FF5722] hover:text-[#FF8A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5722] cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#FF5722] text-[#FF5722]">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                <span>Watch Video</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#BDBDBD]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
                <span>Opp. Prozone Mall, Avinashi Road, Coimbatore</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
                <span>Mon–Sat: 06:00 AM – 10:00 PM</span>
              </span>
            </div>
          </motion.div>

          {/* 2. WHY CHOOSE FITTRACK (4 Key Feature Cards) */}
          <div className="mt-14 rounded-2xl border border-[#333333] bg-[#181818]/95 backdrop-blur-sm shadow-xl">
            <div className="grid grid-cols-1 divide-y divide-[#333333] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {WHY_CHOOSE_BENEFITS.map((benefit) => (
                <div
                  key={benefit.id}
                  className="flex items-start gap-4 p-5 sm:p-6 transition-colors hover:bg-[#202020]/70"
                >
                  <div className="mt-0.5 rounded-xl border border-[#333333] bg-[#101010] p-2.5">
                    {renderBenefitIcon(benefit.iconName)}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">{benefit.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#BDBDBD]">
                      {benefit.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom signature orange rule */}
        <div className="h-1 w-full bg-gradient-to-r from-[#101010] via-[#FF5722] to-[#FF8A00]" />
      </section>

      {/* 3. GYM STATISTICS WITH ANIMATED COUNTERS */}
      <section
        aria-label="FitTrack Studio Statistics"
        className="border-b border-[#333333] bg-[#181818] py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {GYM_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col justify-between rounded-2xl border border-[#333333] bg-[#202020] p-6"
              >
                <div className="font-display text-4xl font-extrabold text-[#FF5722] tabular-nums sm:text-5xl">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-base font-bold text-white">{stat.label}</div>
                <div className="mt-1 text-xs text-[#BDBDBD]">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT FITTRACK PREVIEW */}
      <section className="border-b border-[#333333] bg-[#101010] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              About FitTrack Studio
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Serious Coaching, Modern Floor &amp; Hybrid Training Model
            </h2>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              FitTrack – Gym &amp; Personal Training Studio is built for people who measure
              progress by numbers—reps, weight, heart rate, and consistency. Whether you train
              solo on the open floor, join coached small-group classes, or work 1-on-1 with a
              coach, every session is backed by the FitTrack Member App.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HYBRID_MODEL_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl border border-[#333333] bg-[#181818] p-4"
                >
                  <h3 className="text-sm font-bold text-white">{pillar.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#BDBDBD]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#333333] bg-[#181818] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
              >
                <span>About Our Studio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/locations')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#FF8A00] hover:text-[#FF5722] cursor-pointer"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Coimbatore Location &amp; Access</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#333333] bg-[#181818]">
              <SafeImage
                src={BRAND_ASSETS.aboutStudio}
                alt="Inside FitTrack Gym & Personal Training Studio training floor in Coimbatore"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#333333] bg-[#202020] px-5 py-4 text-xs">
                <div>
                  <span className="font-bold text-white">{BUSINESS_CONTACT.tagline}</span>
                  <span className="mx-2 text-[#333333]">|</span>
                  <span className="text-[#BDBDBD]">{BUSINESS_CONTACT.accessAndParking}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBookModal()}
                  className="font-semibold text-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
                >
                  Book Free Trial →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED TRAINING PROGRAMS */}
      <section className="border-b border-[#333333] bg-[#181818]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
                Training Programs
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Programs Designed Around Your Goals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/schedule')}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-[#333333] bg-[#202020] px-5 py-2 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] sm:self-auto cursor-pointer"
            >
              <span>View Weekly Schedule</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FITNESS_PROGRAMS.map((program) => (
              <motion.article
                key={program.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#333333] bg-[#202020] transition-colors duration-150 hover:border-[#FF5722]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#101010]">
                  <SafeImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#FF8A00]">
                      <span>{program.sessionFormat}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-white">{program.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                      {program.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#333333] pt-4">
                    <a
                      href={`/programs?focus=${program.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/programs', `?focus=${program.slug}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8A00] hover:text-white"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenBookModal(program.title)}
                      className="rounded-full bg-[#FF5722] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#FF8A00] cursor-pointer"
                    >
                      Book Free Trial
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FITTRACK MEMBER APP PREVIEW */}
      <section className="border-b border-[#333333] bg-[#101010] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#333333] bg-[#181818] p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#333333] bg-[#101010]">
                <SafeImage
                  src={BRAND_ASSETS.appDashboard}
                  alt="FitTrack member workout tracking on studio strength machine"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 grid grid-cols-4 gap-2">
                  {APP_TRACKING_METRICS.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-lg border border-[#333333] bg-[#181818]/95 px-2.5 py-2 backdrop-blur-sm"
                    >
                      <div className="text-[10px] text-[#BDBDBD]">{m.label}</div>
                      <div className="font-mono text-xs font-bold text-[#FF8A00] tabular-nums">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#333333] bg-[#181818] px-3 py-1 text-xs font-semibold text-[#FF8A00]">
              <Smartphone className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
              <span>FitTrack Member App</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Track Reps, Weight, Heart Rate &amp; Coach-Visible Progress
            </h2>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              Every workout is automatically logged with sets, reps, load, and heart-rate
              trends—giving both you and your FitTrack trainer complete visibility into your
              training history.
            </p>
            <ul className="grid grid-cols-1 gap-2.5 text-sm text-white sm:grid-cols-2">
              {[
                'Automatic workout logging',
                'Coach-visible workout history',
                'Progress tracking & milestones',
                'Performance trends & workout stats',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <HeartPulse className="h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/app')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-6 py-2.5 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
              >
                <span>Explore FitTrack App</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRAINER & STAFF HIGHLIGHTS */}
      <section className="border-b border-[#333333] bg-[#181818]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
                FitTrack Team
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Meet Our Coaching &amp; Studio Team
              </h2>
              <p className="mt-2 text-sm text-[#BDBDBD]">
                Meet HARISH, SURYA, SRIRAM, and SENTHIL—our dedicated studio leadership,
                coaching, and front-desk team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/trainers')}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-[#333333] bg-[#202020] px-5 py-2 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] sm:self-auto cursor-pointer"
            >
              <span>View All Team Profiles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINER_PROFILES.map((trainer) => (
              <motion.article
                key={trainer.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#333333] bg-[#202020] transition-colors hover:border-[#FF5722]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#101010]">
                  <SafeImage
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#FF8A00]">
                      {trainer.designation}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-white">{trainer.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#BDBDBD]">
                      {trainer.shortBio}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#333333] pt-3">
                    <a
                      href={`/trainers?trainer=${trainer.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/trainers', `?trainer=${trainer.id}`);
                      }}
                      className="text-xs font-semibold text-[#FF8A00] hover:text-white"
                    >
                      View Profile
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBookModal('Personal Training', `${trainer.name} (${trainer.designation})`)
                      }
                      className="text-xs font-bold text-white hover:text-[#FF5722] cursor-pointer"
                    >
                      Book Session →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MEMBERSHIP TIERS PREVIEW */}
      <section className="border-b border-[#333333] bg-[#101010] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Membership Plans
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Basic, Premium &amp; Elite Tiers
            </h2>
            <p className="mt-2 text-sm text-[#BDBDBD]">
              Flexible monthly plans across open-floor, coached classes, and 1-on-1 personal
              training. Experience the studio first with a Free Trial.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors ${
                  plan.recommended
                    ? 'border-[#FF5722] bg-[#202020] shadow-lg shadow-[#FF5722]/10'
                    : 'border-[#333333] bg-[#181818]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-wide text-white">
                      {plan.name}
                    </h3>
                    {plan.recommended && (
                      <span className="rounded-full bg-[#FF5722]/15 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#FF5722]">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 text-2xl font-bold text-[#FF8A00] tabular-nums">
                    {plan.pricePlaceholder}
                  </div>
                  <p className="mt-1 text-xs text-[#BDBDBD]">{plan.billingNote}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">{plan.summary}</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-white">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onOpenBookModal(`${plan.name} Membership Trial`)}
                    className={`min-h-[46px] w-full rounded-full px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                      plan.recommended
                        ? 'bg-gradient-to-r from-[#FF5722] to-[#FF8A00] text-white hover:brightness-110'
                        : 'border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722] hover:text-[#FF8A00]'
                    }`}
                  >
                    Book Free Trial
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8A00] hover:text-[#FF5722] cursor-pointer"
            >
              <span>Compare Full Membership Features</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS SLIDER */}
      <section className="border-b border-[#333333] bg-[#181818] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Member Results &amp; Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Community Experiences
            </h2>
            <p className="mt-1 text-xs text-[#BDBDBD]">
              Sample placeholder testimonials — clearly marked until verified client reviews
              are supplied.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[#333333] bg-[#202020] p-6 sm:p-10">
            <div className="flex items-center gap-1 text-[#FF8A00]" aria-label="5 out of 5 stars">
              {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="mt-4"
              >
                <blockquote className="text-base leading-relaxed text-white sm:text-lg">
                  “{activeTestimonial.quote}”
                </blockquote>
                <p className="mt-3 text-xs font-semibold text-[#FF8A00]">
                  {activeTestimonial.journeyHighlight}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#333333] pt-5 sm:flex-row sm:items-center">
              <div>
                <div className="font-semibold text-white">{activeTestimonial.memberName}</div>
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#333333] bg-[#101010] text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL FREE TRIAL CTA WITH WOVEN GLASS INTERACTION */}
      <section className="relative overflow-hidden bg-[#101010] py-20">
        <ShaderBackground intensity="promotional" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FF8A00]">
            {BUSINESS_CONTACT.tagline}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
            Ready to Start Training at FitTrack?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#BDBDBD] sm:text-lg">
            Experience our coaching, modern equipment, and FitTrack Member App firsthand at our
            Avinashi Road studio in Coimbatore.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WovenGlassButton
              size="hero"
              label="Book Free Trial"
              onActivate={() => onOpenBookModal()}
            />
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#333333] bg-[#181818]/90 px-6 py-3 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4 text-[#FF5722]" aria-hidden="true" />
              <span>Visit Avinashi Road Studio</span>
            </button>
          </div>
        </div>
      </section>

      <StudioVideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        onBookTrial={() => onOpenBookModal()}
      />
    </div>
  );
}
