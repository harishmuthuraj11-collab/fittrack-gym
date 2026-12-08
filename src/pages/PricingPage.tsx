import { CalendarCheck, Check, Info } from 'lucide-react';
import {
  MEMBERSHIP_COMPARISON_ROWS,
  MEMBERSHIP_PLANS,
} from '../data/fittrackData.ts';
import type { PageRoute } from '../types/fittrack.ts';

interface PricingPageProps {
  onNavigate: (path: PageRoute, query?: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <div className="bg-[#0D0D0D] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF8500]">
            Membership Plans
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Compare FitTrack Membership Tiers
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#BDBDBD]">
            Choose between Basic, Premium, and Elite access levels—or experience the studio
            first with a Free 7-Day Gym Trial.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#303030] bg-[#171717] p-4 text-xs leading-relaxed text-[#BDBDBD]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFAA00]" aria-hidden="true" />
          <span>
            <strong className="text-[#F5F5F5]">Pricing &amp; Commercial Terms Notice:</strong>{' '}
            Monthly fees, included session counts, and branch terms displayed below use
            configurable placeholders pending final confirmation by FitTrack management.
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
                  ? 'border-[#FF8500] bg-[#171717]'
                  : 'border-[#303030] bg-[#171717]/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-3xl font-bold tracking-wide text-[#F5F5F5]">
                    {plan.name}
                  </h2>
                  {plan.recommended && (
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF8500]">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="mt-4 text-2xl font-bold text-[#FFAA00] tabular-nums">
                  {plan.pricePlaceholder}
                </div>
                <p className="mt-1 text-xs text-[#BDBDBD]">{plan.billingNote}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">{plan.summary}</p>

                <ul className="mt-6 space-y-3 text-sm text-[#F5F5F5]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8500]"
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
                  onClick={() =>
                    onNavigate(
                      '/book-trial',
                      `?program=${encodeURIComponent(plan.name + ' Membership Trial')}`
                    )
                  }
                  className={`min-h-[46px] w-full rounded-full px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                    plan.recommended
                      ? 'bg-[#FF8500] text-[#0D0D0D] hover:bg-[#FFAA00]'
                      : 'border border-[#303030] bg-[#0D0D0D] text-[#F5F5F5] hover:border-[#FF8500] hover:text-[#FF8500]'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', `?subject=${encodeURIComponent(plan.name + ' Plan Enquiry')}`)
                  }
                  className="min-h-[40px] w-full rounded-full px-4 py-2 text-xs font-semibold text-[#BDBDBD] hover:text-[#FF8500] cursor-pointer"
                >
                  Ask About {plan.name} Details
                </button>
              </div>
            </section>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[#303030] bg-[#171717]">
          <div className="border-b border-[#303030] px-6 py-4">
            <h2 className="font-display text-2xl font-bold text-[#F5F5F5]">
              Membership Feature Comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#303030] bg-[#0D0D0D] text-xs uppercase tracking-wider text-[#BDBDBD]">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Benefit / Feature
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-[#F5F5F5]">
                    Basic
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-[#FF8500]">
                    Premium (Recommended)
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-[#F5F5F5]">
                    Elite
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#303030]">
                {MEMBERSHIP_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#0D0D0D]/40">
                    <td className="px-6 py-4 font-medium text-[#F5F5F5]">{row.feature}</td>
                    <td className="px-6 py-4 text-[#BDBDBD]">{row.basic}</td>
                    <td className="px-6 py-4 font-semibold text-[#FFAA00]">{row.premium}</td>
                    <td className="px-6 py-4 text-[#BDBDBD]">{row.elite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-[#303030] bg-[#171717] p-6 text-center sm:p-8">
          <h2 className="font-display text-3xl font-bold text-[#F5F5F5]">
            Not Sure Which Tier Fits Best?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#BDBDBD]">
            Experience FitTrack for 7 days at zero cost and speak with our coaching team in
            person before choosing a plan.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/book-trial')}
            className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF8500] px-7 py-3 text-sm font-bold text-[#0D0D0D] hover:bg-[#FFAA00] cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Claim Free 7-Day Trial</span>
          </button>
        </div>
      </div>
    </div>
  );
}
