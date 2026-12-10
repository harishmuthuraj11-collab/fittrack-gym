import { CalendarCheck, Check, Info } from 'lucide-react';
import {
  MEMBERSHIP_COMPARISON_ROWS,
  MEMBERSHIP_PLANS,
} from '@/data/fittrackData.ts';
import type { PageRoute } from '@/types/fittrack.ts';

interface PricingPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
  onOpenBookModal: (program?: string) => void;
}

export function PricingPage({ onNavigate, onOpenBookModal }: PricingPageProps) {
  return (
    <div className="bg-[#101010] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8A00]">
            Membership &amp; Pricing
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Basic, Premium &amp; Elite Membership Plans
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Choose the training level that fits your goals—or experience FitTrack first with a
            Free Trial at our Avinashi Road studio.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#181818] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
          <span>
            <strong className="text-white">Transparent Monthly Membership Tiers:</strong>{' '}
            Compare Basic (₹800/month), Premium (₹1,200/month), and Elite (₹1,800/month)
            plans below, or start with a Free Trial at our Coimbatore studio.
          </span>
        </div>

        {/* Membership Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => (
            <section
              key={plan.id}
              aria-label={`${plan.name} Membership Plan`}
              className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                plan.recommended
                  ? 'border-[#FF5722] bg-[#202020] shadow-xl shadow-[#FF5722]/10'
                  : 'border-[#333333] bg-[#181818]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-3xl font-bold tracking-wide text-white">
                    {plan.name}
                  </h2>
                  {plan.recommended && (
                    <span className="rounded-full bg-[#FF5722]/15 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#FF5722]">
                      Most Suitable
                    </span>
                  )}
                </div>

                <div className="mt-4 text-2xl font-bold text-[#FF8A00] tabular-nums">
                  {plan.pricePlaceholder}
                </div>
                <p className="mt-1 text-xs text-[#BDBDBD]">{plan.billingNote}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">{plan.summary}</p>

                <div className="mt-4 rounded-xl border border-[#333333] bg-[#101010] px-3.5 py-2.5 text-xs text-white">
                  <strong className="text-[#FF8A00]">Access:</strong> {plan.trainingAccess}
                </div>

                <ul className="mt-6 space-y-3 text-sm text-white">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5722]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5">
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
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/contact',
                      `?subject=${encodeURIComponent(plan.name + ' Plan Enquiry')}`
                    )
                  }
                  className="min-h-[40px] w-full rounded-full px-4 py-2 text-xs font-semibold text-[#BDBDBD] hover:text-[#FF8A00] cursor-pointer"
                >
                  Ask About {plan.name} Details
                </button>
              </div>
            </section>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[#333333] bg-[#181818]">
          <div className="border-b border-[#333333] px-6 py-4">
            <h2 className="font-display text-2xl font-bold text-white">
              Membership Feature Comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#333333] bg-[#101010] text-xs uppercase tracking-wider text-[#BDBDBD]">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Benefit / Access
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-white">
                    Basic (₹800/mo)
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-[#FF5722]">
                    Premium (₹1,200/mo · Featured)
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-white">
                    Elite (₹1,800/mo)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333333]">
                {MEMBERSHIP_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#202020]/60">
                    <td className="px-6 py-4 font-medium text-white">{row.feature}</td>
                    <td className="px-6 py-4 text-[#BDBDBD]">{row.selfGuided}</td>
                    <td className="px-6 py-4 font-semibold text-[#FF8A00]">{row.coached}</td>
                    <td className="px-6 py-4 text-[#BDBDBD]">{row.performance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-[#333333] bg-[#202020] p-6 text-center sm:p-8">
          <h2 className="font-display text-3xl font-bold text-white">
            Not Sure Which Plan Fits Best?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#BDBDBD]">
            Book a Free Trial to tour the Avinashi Road studio, test the FitTrack Member App,
            and speak with our coaching team before choosing a plan.
          </p>
          <button
            type="button"
            onClick={() => onOpenBookModal()}
            className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF8A00] px-7 py-3 text-sm font-bold text-white hover:brightness-110 cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Free Trial</span>
          </button>
        </div>
      </div>
    </div>
  );
}
