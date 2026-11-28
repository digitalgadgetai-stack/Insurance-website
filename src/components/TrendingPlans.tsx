import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { INSURANCE_PLANS, type InsurancePlan, type PlanCategory } from '../data/insuranceData';

interface TrendingPlansProps {
  activeFilter: PlanCategory | 'All';
  onFilterChange: (filter: PlanCategory | 'All') => void;
  onSelectPlanDetails: (plan: InsurancePlan) => void;
  onRequestQuote: (plan: InsurancePlan) => void;
}

const FILTERS: Array<PlanCategory | 'All'> = ['All', 'Term Life', 'Health', 'Motor & EV', 'Savings'];

export default function TrendingPlans({
  activeFilter,
  onFilterChange,
  onSelectPlanDetails,
  onRequestQuote
}: TrendingPlansProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visiblePlans =
    activeFilter === 'All'
      ? INSURANCE_PLANS
      : INSURANCE_PLANS.filter((plan) => plan.category === activeFilter);

  return (
    <section id="plans" className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Segmented Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-blue-700">
              2026 India Portfolio · Researched &amp; Updated
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              Trending 2026 insurance plans
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Built around India’s 2026 shifts: 0% GST on retail health and term policies, IRDAI Cashless Everywhere, EV battery cover, and Zero-Cost Special Exit protection.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar shrink-0"
            role="tablist"
            aria-label="Filter Insurance Plans"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(filter)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer min-h-[40px] ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter === 'All' ? `All Plans (${INSURANCE_PLANS.length})` : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Single-Elevation Card Grid (Zero Pill Sandwiches) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visiblePlans.map((plan) => (
            <article
              key={plan.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col transition-colors hover:border-slate-300"
            >
              {/* 4:3 Bespoke Editorial Image */}
              <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
                {!failedImages[plan.id] ? (
                  <img
                    src={plan.image}
                    alt={plan.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [plan.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center p-6 text-center">
                    <span className="font-display font-bold text-base text-white">
                      {plan.title}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] text-slate-300">Starting from</p>
                    <p className="font-mono-num text-xl font-semibold leading-tight">
                      {plan.startingPrice}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-emerald-300">{plan.gstStatus}</p>
                </div>
              </div>

              {/* Card Body with Quiet Unboxed Metadata */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">{plan.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{plan.coverageRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{plan.taxBenefit}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900 mt-2 leading-snug">
                    {plan.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{plan.priceBasis}</p>

                  <ul className="mt-4 space-y-2.5">
                    {plan.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] text-slate-700 leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Row */}
                <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectPlanDetails(plan)}
                    className="py-2.5 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap min-h-[42px] cursor-pointer"
                  >
                    View Breakdown
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(plan)}
                    className="py-2.5 px-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap min-h-[42px] cursor-pointer"
                  >
                    <span>Get Free Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
