import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Dumbbell,
  Eye,
  HeartPulse,
  History,
  TrendingUp,
} from 'lucide-react';
import {
  APP_FEATURES_LIST,
  APP_TRACKING_METRICS,
  BRAND_ASSETS,
} from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';
import { SafeImage } from '@/components/SafeImage.tsx';

interface AppShowcasePageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: (program?: string) => void;
}

export function AppShowcasePage({ onNavigate, onOpenBookModal }: AppShowcasePageProps) {
  const [activeMetricId, setActiveMetricId] = useState(APP_TRACKING_METRICS[0].id);
  const activeMetric =
    APP_TRACKING_METRICS.find((m) => m.id === activeMetricId) ?? APP_TRACKING_METRICS[0];

  const getFeatureIcon = (id: string) => {
    switch (id) {
      case 'auto-logging':
        return <ClipboardList className="h-5 w-5 text-[#FF5722]" aria-hidden="true" />;
      case 'coach-history':
        return <Eye className="h-5 w-5 text-[#FF5722]" aria-hidden="true" />;
      case 'progress-tracking':
        return <Activity className="h-5 w-5 text-[#FF5722]" aria-hidden="true" />;
      case 'performance-trends':
        return <TrendingUp className="h-5 w-5 text-[#FF5722]" aria-hidden="true" />;
      case 'workout-stats':
        return <BarChart3 className="h-5 w-5 text-[#FF5722]" aria-hidden="true" />;
      default:
        return <History className="h-5 w-5 text-[#FF5722]" aria-hidden="true" />;
    }
  };

  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              FitTrack Member App
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Every Rep, Weight &amp; Heart-Rate Milestone — Logged Automatically
            </h1>
            <p className="text-base leading-relaxed text-[#BDBDBD]">
              Unlike ordinary gyms, FitTrack pairs hands-on coaching with the FitTrack Member
              App. Track your reps, weight lifted, heart rate, and workout progress over time
              with a complete history shared directly with your coach.
            </p>

            {/* Interactive Tracking Pill Selector */}
            <div className="rounded-2xl border border-[#333333] bg-[#181818] p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#BDBDBD]">
                What Members Track Inside FitTrack
              </div>
              <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Tracked metrics">
                {APP_TRACKING_METRICS.map((metric) => {
                  const selected = metric.id === activeMetric.id;
                  return (
                    <button
                      key={metric.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveMetricId(metric.id)}
                      className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FF5722] text-white'
                          : 'border border-[#333333] bg-[#202020] text-[#BDBDBD] hover:border-[#FF5722] hover:text-white'
                      }`}
                    >
                      {metric.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-[#333333] bg-[#202020] p-4">
                <div>
                  <div className="text-xs text-[#BDBDBD]">{activeMetric.label}</div>
                  <div className="mt-1 text-sm text-white">{activeMetric.detail}</div>
                </div>
                <div className="shrink-0 font-mono text-2xl font-bold text-[#FF8A00] tabular-nums">
                  {activeMetric.value}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenBookModal('Premium Membership Trial')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#FF5722]/25 hover:brightness-110 cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book Free Trial</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/pricing')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#333333] bg-[#181818] px-6 py-3 text-sm font-semibold text-white hover:border-[#FF5722] hover:text-[#FF8A00] cursor-pointer"
              >
                <span>Compare Membership Plans</span>
              </button>
            </div>
          </div>

          {/* Supplied Dashboard Workout Image + App Telemetry Mockup */}
          <div className="lg:col-span-6">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="relative overflow-hidden rounded-3xl border border-[#333333] bg-[#181818] p-4 sm:p-6 shadow-2xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#333333] bg-[#101010]">
                <SafeImage
                  src={BRAND_ASSETS.appDashboard}
                  alt="FitTrack member logging bicep curl reps and working weight inside the studio"
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/20 to-transparent" />
                <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-[#333333] bg-[#101010]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#FF5722]" />
                  <span>Auto-Logging Active · Coach Sync Enabled</span>
                </div>
              </div>

              {/* Clean UI Readout Strip */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-[#333333] bg-[#202020] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#BDBDBD]">
                    <Dumbbell className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                    <span>Reps</span>
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-white tabular-nums">
                    4 × 10
                  </div>
                </div>
                <div className="rounded-xl border border-[#333333] bg-[#202020] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#BDBDBD]">
                    <Activity className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                    <span>Weight</span>
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-white tabular-nums">
                    85 kg
                  </div>
                </div>
                <div className="rounded-xl border border-[#333333] bg-[#202020] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#BDBDBD]">
                    <HeartPulse className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                    <span>Heart Rate</span>
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#FF8A00] tabular-nums">
                    148 bpm
                  </div>
                </div>
                <div className="rounded-xl border border-[#333333] bg-[#202020] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#BDBDBD]">
                    <TrendingUp className="h-3.5 w-3.5 text-[#FF5722]" aria-hidden="true" />
                    <span>Progress</span>
                  </div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#FF5722] tabular-nums">
                    +14%
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-[#BDBDBD]">
                Sample telemetry readout illustrating FitTrack Member App workout stats,
                progress trends, and coach-visible history.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 6 Core App Features */}
        <div className="mt-16 border-t border-[#333333] pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
              Built for Serious Progress
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Six Core FitTrack App Capabilities
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {APP_FEATURES_LIST.map((feature) => (
              <article
                key={feature.id}
                className="rounded-2xl border border-[#333333] bg-[#202020] p-6 transition-colors hover:border-[#FF5722]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#333333] bg-[#181818]">
                  {getFeatureIcon(feature.id)}
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#FF8A00]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Included with FitTrack Studio</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
