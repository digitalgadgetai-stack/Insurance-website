/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AdSlot from './components/AdSlot';
import TrendingPlans from './components/TrendingPlans';
import PremiumCalculator from './components/PremiumCalculator';
import ComparisonMatrix from './components/ComparisonMatrix';
import GuidesAndClaims from './components/GuidesAndClaims';
import Footer from './components/Footer';
import Modals, { type InfoModalType, type QuoteContext } from './components/Modals';
import type { BuyerGuide, InsurancePlan, PlanCategory } from './data/insuranceData';

export default function App() {
  const [activePlanFilter, setActivePlanFilter] = useState<PlanCategory | 'All'>('All');
  const [quoteContext, setQuoteContext] = useState<QuoteContext | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<InsurancePlan | null>(null);
  const [selectedGuide, setSelectedGuide] = useState<BuyerGuide | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === message ? null : prev));
    }, 3200);
  }, []);

  const jumpToCategory = useCallback(
    (category: PlanCategory) => {
      setActivePlanFilter(category);
      const el = document.getElementById('plans');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered 2026 plans: ${category}`);
    },
    [showToast]
  );

  const openQuoteFromPlan = useCallback((plan: InsurancePlan) => {
    setQuoteContext({
      category: plan.category,
      planName: plan.title,
      meta: `${plan.startingPrice} · ${plan.gstStatus} · ${plan.taxBenefit}`
    });
  }, []);

  const openQuoteFromGuide = useCallback((guide: BuyerGuide) => {
    setQuoteContext({
      category: guide.category,
      planName: `${guide.category} — 2026 Buyer Guide Comparison`,
      meta: '0% GST Retail Rates · Unbiased policy audit & brochure'
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onOpenQuote={(opts) => setQuoteContext(opts)}
        onOpenModal={(modal) => setInfoModal(modal)}
      />

      <main className="flex-1">
        {/* AD UNIT 1: Above-the-Fold 320x50 Banner (Immediately visible under Navbar) */}
        <AdSlot variant="top-hero-bar" onOpenAdSpecs={() => setInfoModal('ads')} />

        {/* 1. Hero Section + Live 2026 Quick Quote Widget + IRDAI Proof Strip */}
        <HeroSection
          onOpenQuote={(opts) => setQuoteContext(opts)}
          onBrowseCategory={jumpToCategory}
        />

        {/* AD UNIT 2: High-Visibility Native Banner (Right below Hero, above Trending Plans) */}
        <AdSlot variant="native-banner" onOpenAdSpecs={() => setInfoModal('ads')} />

        {/* 2. 2026 Trending Insurance Plans Grid with Category Filters */}
        <TrendingPlans
          activeFilter={activePlanFilter}
          onFilterChange={setActivePlanFilter}
          onSelectPlanDetails={(plan) => setSelectedPlan(plan)}
          onRequestQuote={openQuoteFromPlan}
        />

        {/* AD UNIT 3: Mid-Page 468x60 Banner (Between Trending Plans & Calculator) */}
        <AdSlot variant="banner-468" onOpenAdSpecs={() => setInfoModal('ads')} />

        {/* 3. Real-Time 2026 Premium, 0% GST Relief & Sec 80C/80D Calculator */}
        <PremiumCalculator onLockQuote={(opts) => setQuoteContext(opts)} />

        {/* AD UNIT 4: Post-Calculator 728x90 Leaderboard (Auto-scales cleanly on Mobile & Desktop) */}
        <AdSlot variant="leaderboard-728" onOpenAdSpecs={() => setInfoModal('ads')} />

        {/* 4. Side-by-Side 2026 Matrix & Verified IRDAI CSR Benchmarks */}
        <ComparisonMatrix onOpenQuote={(opts) => setQuoteContext(opts)} />

        {/* 5. 2026 Research Guides (+ 300x250 Rect Ad), Claim Concierge, Proof & FAQs (+ 160x600 & 160x300 Rails) */}
        <GuidesAndClaims
          onOpenGuide={(guide) => setSelectedGuide(guide)}
          onOpenAdSpecs={() => setInfoModal('ads')}
        />
      </main>

      <Footer
        onJumpToCategory={jumpToCategory}
        onOpenModal={(modal) => setInfoModal(modal)}
      />

      {/* Slim Android / Mobile Sticky Quick Quote Bar (52px height — keeps total sticky < 14% of mobile viewport) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-[52px] bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 flex items-center justify-between gap-2">
        <a
          href="#calculator"
          className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 whitespace-nowrap"
        >
          Calculator
        </a>
        <button
          type="button"
          onClick={() =>
            setQuoteContext({
              category: 'Term Life',
              planName: 'Instant 2026 Free Quote',
              meta: '0% GST Retail Health & Term Comparison'
            })
          }
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-blue-700 active:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
        >
          <span>Get Free 2026 Quote</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Modals Suite */}
      <Modals
        quoteContext={quoteContext}
        onCloseQuote={() => setQuoteContext(null)}
        selectedPlan={selectedPlan}
        onClosePlan={() => setSelectedPlan(null)}
        onQuoteFromPlan={openQuoteFromPlan}
        selectedGuide={selectedGuide}
        onCloseGuide={() => setSelectedGuide(null)}
        onQuoteFromGuide={openQuoteFromGuide}
        infoModal={infoModal}
        onCloseInfo={() => setInfoModal(null)}
        onRequestCallback={() =>
          setQuoteContext({
            category: 'Health',
            planName: 'Priority 15-Minute Advisor Callback',
            meta: '24/7 Claim Desk & 2026 Policy Comparison'
          })
        }
        onToast={showToast}
      />

      {/* Non-Blocking Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2.5 max-w-xs"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span className="text-xs font-medium leading-snug">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
