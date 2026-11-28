import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  BUYER_GUIDES,
  TESTIMONIALS,
  FAQ_ITEMS,
  type BuyerGuide
} from '../data/insuranceData';
import AdSlot from './AdSlot';

interface GuidesAndClaimsProps {
  onOpenGuide: (guide: BuyerGuide) => void;
  onOpenAdSpecs: () => void;
}

const CLAIM_STEPS = [
  {
    number: '01',
    title: 'Sub-Limit & Policy Audit',
    description:
      'Before you pay a single rupee, we surface room-rent caps, co-payment clauses, 36-month PED rules, and consumables coverage in plain English.'
  },
  {
    number: '02',
    title: 'Paperless CKYC & Bima Sugam e-IA',
    description:
      'Complete digital KYC in under 3 minutes and store your policy in an electronic Insurance Account (e-IA) so nominees can always access it instantly.'
  },
  {
    number: '03',
    title: '24/7 Human Claim Concierge',
    description:
      'Dedicated Indian claim managers coordinate directly with hospital TPA desks under IRDAI’s 1-hour pre-auth and 3-hour discharge turnaround mandates.'
  }
];

export default function GuidesAndClaims({
  onOpenGuide,
  onOpenAdSpecs
}: GuidesAndClaimsProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* 2026 Research Buyer's Guides + Native Ad Slot 3 */}
      <section id="guides" className="py-14 md:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-semibold text-blue-700">
              Research-Backed Insights · India 2026
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              2026 insurance trends &amp; buyer’s guides
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Practical guides explaining how India’s 0% GST overhaul, IRDAI Cashless Everywhere, Special Exit term math, and EV battery clauses protect your household finances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUYER_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="aspect-4/3 bg-slate-100 overflow-hidden">
                    {!failedImages[guide.id] ? (
                      <img
                        src={guide.image}
                        alt={guide.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [guide.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-800 flex items-center justify-center p-4 text-center text-xs font-semibold text-white">
                        {guide.category} Guide
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">{guide.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{guide.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{guide.updatedLabel}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 mt-2 leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {guide.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onOpenGuide(guide)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 min-h-[36px] cursor-pointer"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}

            {/* AD UNIT 5: 300x250 Medium Rectangle */}
            <AdSlot variant="rect-300" onOpenAdSpecs={onOpenAdSpecs} />
          </div>
        </div>
      </section>

      {/* Claim Concierge Process + Adjacent Attributable Policyholder Proof */}
      <section id="claims" className="py-14 md:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-emerald-700">
              End-to-End Claim Support · 24/7 India Desk
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
              How we stay with your family when claims matter
            </h2>
          </div>

          {/* Editorial Numbered Steps (No icon-on-top card clichés) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 border-b border-slate-200">
            {CLAIM_STEPS.map((step) => (
              <div key={step.number} className="space-y-2.5">
                <p className="font-mono-num text-sm font-semibold text-blue-700">
                  {step.number}.
                </p>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Attributable Policyholder Outcomes (Claim-to-Proof Adjacency) */}
          <div className="mt-14 rounded-2xl bg-[#0B162C] text-white p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-emerald-300">
                  Verified 2025–2026 Policyholder Outcomes
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold mt-1">
                  Real claim resolutions across India
                </h3>
              </div>
              <p className="text-xs text-slate-400">
                Bengaluru · Mumbai · Delhi NCR
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-slate-900/90 border border-white/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono-num text-xs font-semibold text-emerald-300">
                      {item.outcome}
                    </p>
                    <p className="text-sm text-slate-200 leading-relaxed mt-3">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-700 text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                      <p className="text-xs text-slate-400 truncate">
                        {item.role} · {item.policy}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 2026 FAQ Accordion + 160x600 & 160x300 Vertical Banners (Visible on Desktop & Mobile) */}
      <section id="faq" className="py-14 md:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col xl:flex-row items-center xl:items-start justify-center gap-8">
            {/* Left Skyscraper 160x600 (Left Rail on Desktop, Visible below FAQ on Mobile/Tablet) */}
            <div className="order-2 xl:order-1 shrink-0">
              <AdSlot variant="skyscraper-600" onOpenAdSpecs={onOpenAdSpecs} />
            </div>

            {/* Main FAQ Column */}
            <div className="order-1 xl:order-2 flex-1 w-full max-w-4xl min-w-0">
              <div className="mb-10">
                <p className="text-xs sm:text-sm font-semibold text-blue-700">
                  2026 Regulatory Answers
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1.5">
                  Frequently asked questions
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2">
                  Clear answers on 0% GST, IRDAI Cashless Everywhere, Bima Sugam, 3-year PED waiting periods, and tax deductions.
                </p>
              </div>

              <div className="space-y-3">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-slate-900 hover:text-blue-700 transition-colors min-h-[54px] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-blue-700' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Vertical Banner 160x300 (Right Rail on Desktop, Visible below FAQ on Mobile/Tablet) */}
            <div className="order-3 shrink-0">
              <AdSlot variant="skyscraper-300" onOpenAdSpecs={onOpenAdSpecs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
