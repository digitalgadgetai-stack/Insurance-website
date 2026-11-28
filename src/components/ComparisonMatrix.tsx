import { useState } from 'react';
import {
  COMPARISON_ROWS,
  INSURER_BENCHMARKS,
  type PlanCategory
} from '../data/insuranceData';

interface ComparisonMatrixProps {
  onOpenQuote: (opts: { category: PlanCategory; planName: string; meta?: string }) => void;
}

export default function ComparisonMatrix({ onOpenQuote }: ComparisonMatrixProps) {
  const [view, setView] = useState<'categories' | 'csr'>('categories');

  return (
    <section id="compare" className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-blue-700">
              Transparent 2026 Benchmarks · FY 2025–26 IRDAI Data
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              Side-by-side plan &amp; insurer comparison
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0 self-start lg:self-auto"
            role="tablist"
            aria-label="Comparison View"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'categories'}
              onClick={() => setView('categories')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap min-h-[40px] cursor-pointer ${
                view === 'categories'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Plan Categories (2026)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'csr'}
              onClick={() => setView('csr')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap min-h-[40px] cursor-pointer ${
                view === 'csr'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IRDAI Insurer CSR
            </button>
          </div>
        </div>

        {view === 'categories' ? (
          <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#0B162C] text-white text-xs">
                    <th className="py-4 px-5 font-semibold">Insurance Category</th>
                    <th className="py-4 px-5 font-semibold">Key 2026 Features</th>
                    <th className="py-4 px-5 font-semibold">Starting Rate</th>
                    <th className="py-4 px-5 font-semibold">GST</th>
                    <th className="py-4 px-5 font-semibold">Claim Turnaround</th>
                    <th className="py-4 px-5 font-semibold">Tax Benefit</th>
                    <th className="py-4 px-5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.category} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-semibold text-slate-900">{row.category}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{row.subtitle}</div>
                      </td>
                      <td className="py-4 px-5 text-xs text-slate-700 leading-relaxed max-w-xs">
                        {row.key2026Features}
                      </td>
                      <td className="py-4 px-5 font-mono-num font-semibold text-blue-700 whitespace-nowrap">
                        {row.startingRate}
                      </td>
                      <td className="py-4 px-5 font-mono-num text-xs font-semibold text-emerald-700 whitespace-nowrap">
                        {row.gstRate}
                      </td>
                      <td className="py-4 px-5 text-xs text-slate-700 whitespace-nowrap">
                        {row.claimSla}
                      </td>
                      <td className="py-4 px-5 text-xs font-medium text-slate-900 whitespace-nowrap">
                        {row.taxSection}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuote({
                              category: row.planCategory,
                              planName: row.category,
                              meta: `${row.startingRate} · ${row.gstRate} · ${row.taxSection}`
                            })
                          }
                          className="px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap transition-colors min-h-[38px] cursor-pointer"
                        >
                          Get Quote
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
              <span>
                IRDAI Master Circular mandates 1-hour cashless pre-authorization and 3-hour final hospital discharge approval.
              </span>
              <span className="font-mono-num">FY 2026–27 Reference</span>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INSURER_BENCHMARKS.map((item) => (
                <div
                  key={item.insurer}
                  className="p-5 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-blue-700">{item.segment}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.networkOrTurnaround}</span>
                      </p>
                      <h3 className="font-display font-bold text-base text-slate-900 mt-1">
                        {item.insurer}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.highlight}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono-num text-xl font-semibold text-emerald-700">
                        {item.csrPercent.toFixed(2)}%
                      </p>
                      <p className="text-[11px] text-slate-500">IRDAI CSR</p>
                    </div>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full"
                      style={{ width: `${Math.min(100, item.csrPercent)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Source: Multi-year IRDAI annual disclosures and insurer public filings (FY 2024–25 / 2025–26). Alongside Claim Settlement Ratio (CSR), always compare Amount Settlement Ratio (for term life) and complaints per 10,000 claims (for health insurance).
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
