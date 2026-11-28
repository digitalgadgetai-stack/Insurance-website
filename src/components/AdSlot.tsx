import { ExternalLink } from 'lucide-react';

interface AdSlotProps {
  variant: 'leaderboard' | 'in-feed' | 'native-card' | 'multiplex';
  onOpenAdSpecs: () => void;
}

export default function AdSlot({ variant, onOpenAdSpecs }: AdSlotProps) {
  if (variant === 'leaderboard') {
    return (
      <section aria-label="Advertisement" className="bg-slate-50 py-5 border-b border-slate-200">
        <div className="max-w-[760px] mx-auto px-4">
          <div className="flex items-center justify-between mb-1.5 text-[11px] text-slate-500">
            <span>Advertisement</span>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="hover:text-blue-700 underline-offset-2 hover:underline cursor-pointer"
            >
              AdSense &amp; HTML Placement Specs
            </button>
          </div>
          <div className="min-h-[100px] md:min-h-[90px] w-full rounded-xl border border-dashed border-slate-300 bg-white px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold text-slate-900">
                Responsive Leaderboard Ad Container · 728×90 Desktop / 320×100 Mobile
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                CLS-safe reserved slot ready for Google AdSense, Google Ad Manager, or BFSI sponsors.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Ad Tag
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'in-feed') {
    return (
      <section aria-label="Advertisement" className="bg-slate-50 py-6 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-1.5 text-[11px] text-slate-500">
            <span>Advertisement · Mid-Page In-Feed Placement</span>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="hover:text-blue-700 underline-offset-2 hover:underline cursor-pointer"
            >
              Ad Specs
            </button>
          </div>
          <div className="min-h-[120px] rounded-xl border border-dashed border-slate-300 bg-white p-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold text-slate-900">
                High-Viewability Display / Fluid Ad Unit (970×90 Desktop · 300×250 Mobile)
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Positioned cleanly between Trending Plans and the Live Calculator with 0.00 Cumulative Layout Shift.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get AdSense Snippet
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'native-card') {
    return (
      <aside
        aria-label="Sponsored Advertisement"
        className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 flex flex-col justify-between min-h-[340px]"
      >
        <div>
          <p className="text-xs font-medium text-slate-500">Advertisement · Native In-Feed</p>
          <div className="mt-4 rounded-xl bg-[#0B162C] text-white p-4">
            <p className="text-xs text-emerald-300 font-medium">Partner Spotlight Slot</p>
            <p className="font-display font-bold text-base mt-1 leading-snug">
              High-CPC BFSI, Wealth &amp; Tax-Saving Partner Placement
            </p>
          </div>
          <p className="text-sm font-semibold text-slate-900 mt-4 leading-snug">
            Native Responsive Card Unit (Fluid In-Feed)
          </p>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Matches the 4-column guide grid geometry on desktop and stacks naturally on Android/mobile screens without breaking typography or shifting layout.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAdSpecs}
          className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer min-h-[42px]"
        >
          <span>Integrate AdSense Unit</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
        </button>
      </aside>
    );
  }

  // multiplex
  return (
    <section aria-label="Advertisement" className="bg-white py-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-2 text-[11px] text-slate-500">
          <span>Advertisement · Pre-Footer Multiplex Container</span>
          <button
            type="button"
            onClick={onOpenAdSpecs}
            className="hover:text-blue-700 underline-offset-2 hover:underline cursor-pointer"
          >
            AdSense Multiplex Specs
          </button>
        </div>
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 sm:p-6 min-h-[175px] flex flex-col justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <p className="text-xs text-slate-500">Multiplex Slot 01</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                Tax-Saving ELSS &amp; NPS 2026 Plans
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <p className="text-xs text-slate-500">Multiplex Slot 02</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                Preventive Senior Health Checkups
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <p className="text-xs text-slate-500">Multiplex Slot 03</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                EV Home Charger &amp; Roadside Plans
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 text-center">
            Drop your Google AdSense <code className="font-mono-num text-slate-700">data-ad-format="autorelaxed"</code> tag directly into this CLS-safe container.
          </p>
        </div>
      </div>
    </section>
  );
}
