import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Dumbbell,
  MapPin,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_CONTACT,
  HYBRID_MODEL_PILLARS,
  WHY_CHOOSE_BENEFITS,
} from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import { SafeImage } from '@/components/SafeImage.tsx';

interface AboutPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: (program?: string) => void;
}

export function AboutPage({ onNavigate, onOpenBookModal }: AboutPageProps) {
  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Studio Overview + Supplied About Studio Photo */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              About FitTrack Studio
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Performance-Driven Coaching &amp; Strength Studio in Coimbatore
            </h1>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              FitTrack – Gym &amp; Personal Training Studio is built for adults who take their
              training seriously—whether returning to fitness or chasing new personal records. We
              combine a serious strength-and-conditioning floor with attentive personal coaching
              and measurable workout tracking.
            </p>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              <strong className="text-white">Our Mission &amp; Philosophy:</strong> Remove
              guesswork from training. Every workout is structured around progressive overload,
              sound technique, coach accountability, and real data tracked through the FitTrack
              Member App.
            </p>

            <div className="rounded-xl border border-[#333333] bg-[#181818] p-4 space-y-2 text-xs text-[#BDBDBD]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                <span className="text-white">{BUSINESS_CONTACT.flagshipAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]" aria-hidden="true" />
                <span>
                  {BUSINESS_CONTACT.operatingHours} · {BUSINESS_CONTACT.accessAndParking}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onOpenBookModal()}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-6 py-2.5 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book Free Trial</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/programs')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#333333] bg-[#181818] px-6 py-2.5 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-[#333333] bg-[#181818]">
              <SafeImage
                src={BRAND_ASSETS.aboutStudio}
                alt="Inside FitTrack Gym & Personal Training Studio training floor"
                loading="eager"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="flex items-center gap-5 rounded-2xl border border-[#333333] bg-[#202020] p-5">
              <img
                src={BRAND_ASSETS.emblemLogo}
                alt="FitTrack Gym & Personal Training Studio Emblem"
                className="h-16 w-auto shrink-0 object-contain mix-blend-lighten"
              />
              <div className="text-xs leading-relaxed text-[#BDBDBD]">
                <div className="font-bold text-white">{BUSINESS_CONTACT.tagline}</div>
                <p className="mt-1">
                  Structured around {BUSINESS_CONTACT.eyebrow} with {BUSINESS_CONTACT.motto}.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hybrid Fitness Model */}
        <section className="border-t border-[#333333] pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              How FitTrack Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Our Hybrid Fitness Model
            </h2>
            <p className="mt-2 text-sm text-[#BDBDBD]">
              Combine independent floor access, structured small-group coaching, 1-on-1
              performance training, and connected tracking in one studio ecosystem.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HYBRID_MODEL_PILLARS.map((pillar, index) => (
              <article
                key={pillar.id}
                className="rounded-2xl border border-[#333333] bg-[#202020] p-6 transition-colors hover:border-[#FF5722]"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5722]/15 font-mono text-sm font-bold text-[#FF5722]">
                  0{index + 1}
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Gym Facilities, Personalized Coaching & Member Experience */}
        <section className="border-t border-[#333333] pt-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#333333] bg-[#181818] p-6">
              <Dumbbell className="h-6 w-6 text-[#FF5722]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">Modern Gym Facilities</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                Plate-loaded resistance stations, calibrated dumbbells, functional conditioning
                lanes, 24/7 key-fob entry, and convenient visitor parking on Avinashi Road.
              </p>
            </div>
            <div className="rounded-2xl border border-[#333333] bg-[#181818] p-6">
              <ShieldCheck className="h-6 w-6 text-[#FF5722]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">Personalized Coaching Approach</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                Every trial and coaching plan starts with your current baseline, movement
                mechanics, and realistic weekly milestones rather than cookie-cutter workouts.
              </p>
            </div>
            <div className="rounded-2xl border border-[#333333] bg-[#181818] p-6">
              <Smartphone className="h-6 w-6 text-[#FF5722]" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">Connected Member Experience</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                View your logged reps, weights, heart-rate trends, and training history inside
                the FitTrack Member App—visible to your coach before every session.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose FitTrack */}
        <section className="border-t border-[#333333] pt-14">
          <h2 className="font-display text-3xl font-bold text-white">Why Choose FitTrack</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_BENEFITS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#333333] bg-[#202020] p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-[#FF5722]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
