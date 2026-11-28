import { useState, useEffect, type FormEvent } from 'react';
import { X, Check, Copy, Download, ArrowRight } from 'lucide-react';
import type { BuyerGuide, InsurancePlan, PlanCategory } from '../data/insuranceData';
import { buildStandaloneHtml } from '../utils/standaloneHtmlGenerator';

export interface QuoteContext {
  category: PlanCategory;
  planName: string;
  meta?: string;
  age?: number;
  city?: string;
}

export type InfoModalType = 'privacy' | 'terms' | 'ads' | 'grievance' | 'helpline' | 'export';

interface ModalsProps {
  quoteContext: QuoteContext | null;
  onCloseQuote: () => void;
  selectedPlan: InsurancePlan | null;
  onClosePlan: () => void;
  onQuoteFromPlan: (plan: InsurancePlan) => void;
  selectedGuide: BuyerGuide | null;
  onCloseGuide: () => void;
  onQuoteFromGuide: (guide: BuyerGuide) => void;
  infoModal: InfoModalType | null;
  onCloseInfo: () => void;
  onRequestCallback: () => void;
  onToast: (message: string) => void;
}

function copyTextFallback(text: string): boolean {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export default function Modals({
  quoteContext,
  onCloseQuote,
  selectedPlan,
  onClosePlan,
  onQuoteFromPlan,
  selectedGuide,
  onCloseGuide,
  onQuoteFromGuide,
  infoModal,
  onCloseInfo,
  onRequestCallback,
  onToast
}: ModalsProps) {
  // Lead Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('30');
  const [city, setCity] = useState('Bengaluru');
  const [deliveryMode, setDeliveryMode] = useState('WhatsApp PDF + Short Call');
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (quoteContext) {
      if (quoteContext.age) setAge(String(quoteContext.age));
      if (quoteContext.city) setCity(quoteContext.city);
      setErrors({});
      setSubmittedRef(null);
    }
  }, [quoteContext]);

  // Escape Key closes any active modal
  useEffect(() => {
    const hasOpen = Boolean(quoteContext || selectedPlan || selectedGuide || infoModal);
    document.body.style.overflow = hasOpen ? 'hidden' : '';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseQuote();
        onClosePlan();
        onCloseGuide();
        onCloseInfo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quoteContext, selectedPlan, selectedGuide, infoModal, onCloseQuote, onClosePlan, onCloseGuide, onCloseInfo]);

  const handleLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');
    const numericAge = Number(age);

    if (cleanName.length < 2) {
      nextErrors.name = 'Enter your full name (minimum 2 characters).';
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (Number.isNaN(numericAge) || numericAge < 18 || numericAge > 75) {
      nextErrors.age = 'Age must be between 18 and 75 years.';
    }
    if (!consent) {
      nextErrors.consent = 'Please confirm contact authorization to receive your quote.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const refId = `SP-2026-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmittedRef(refId);
    onToast(`Quote request confirmed (${refId})`);
  };

  const handleCopyRef = () => {
    if (!submittedRef) return;
    copyTextFallback(submittedRef);
    onToast(`Copied Reference ID: ${submittedRef}`);
  };

  const handleDownloadHtml = () => {
    const html = buildStandaloneHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'surakshaprime-2026-insurance-landing.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onToast('Downloaded complete standalone HTML file');
  };

  const handleCopyHtml = () => {
    const html = buildStandaloneHtml();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(html)
        .then(() => onToast('Complete HTML code copied to clipboard'))
        .catch(() => {
          copyTextFallback(html);
          onToast('Complete HTML code copied to clipboard');
        });
    } else {
      copyTextFallback(html);
      onToast('Complete HTML code copied to clipboard');
    }
  };

  const INTEGRATED_AD_SUMMARY = `Active Integrated Ad Units (Live in App & Standalone HTML):
1. Desktop Leaderboard (728x90)   -> bauval.org/22/0ec0bda9d2e9a12e1082fcc181388114
2. Mobile Banner (320x50)         -> bauval.org/22/26ffce7194597d4c8f8e38fdb660b69b
3. Mid-Page Banner (468x60)       -> bauval.org/22/5585932eaf73d9f61e70961d3ce546a1
4. Medium Rectangle (300x250)     -> bauval.org/22/b20d3483f794a22abfcc8f1bb14de6c8
5. Left Skyscraper (160x600)      -> bauval.org/22/fa81d15f7691a6303f7e7581ac293fbd
6. Right Vertical (160x300)       -> bauval.org/22/cb24b49de4cb0f7aab13e33c4121e02e
7. Pre-Footer Native Banner       -> bauval.org/21/776b36b9eec0c842694d5fb28804db4a
8. Global Network Scripts         -> abscloud.org/1/... & bauval.org/14/...`;

  return (
    <>
      {/* 1. QUOTE LEAD-CAPTURE MODAL */}
      {quoteContext && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
          onClick={onCloseQuote}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-heading"
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B162C] text-white px-6 py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-emerald-300">{quoteContext.category}</p>
                <h3 id="quote-modal-heading" className="font-display font-bold text-lg mt-0.5">
                  Request Your 2026 Comparison Quote
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseQuote}
                aria-label="Close quote modal"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!submittedRef ? (
              <div className="p-6">
                <div className="mb-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs text-slate-500">Selected plan or estimate</p>
                  <p className="font-display font-bold text-sm text-slate-900 mt-0.5">
                    {quoteContext.planName}
                  </p>
                  {quoteContext.meta && (
                    <p className="text-xs text-blue-700 font-medium mt-1">{quoteContext.meta}</p>
                  )}
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="lead-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
                    />
                    {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="lead-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                        Indian Mobile Number
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500">
                          +91
                        </span>
                        <input
                          id="lead-phone"
                          type="tel"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="9876543210"
                          className="w-full pl-12 pr-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 font-mono-num focus:border-blue-700 focus:outline-none min-h-[44px]"
                        />
                      </div>
                      {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="lead-age" className="block text-xs font-semibold text-slate-700 mb-1">
                        Age (Years)
                      </label>
                      <input
                        id="lead-age"
                        type="number"
                        min={18}
                        max={75}
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 font-mono-num focus:border-blue-700 focus:outline-none min-h-[44px]"
                      />
                      {errors.age && <p className="text-xs text-rose-600 mt-1">{errors.age}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="lead-city" className="block text-xs font-semibold text-slate-700 mb-1">
                        City
                      </label>
                      <input
                        id="lead-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Your City"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-delivery" className="block text-xs font-semibold text-slate-700 mb-1">
                        Quote Delivery Preference
                      </label>
                      <select
                        id="lead-delivery"
                        value={deliveryMode}
                        onChange={(e) => setDeliveryMode(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-blue-700 focus:outline-none min-h-[44px]"
                      >
                        <option>WhatsApp PDF + Short Call</option>
                        <option>WhatsApp Brochure Only</option>
                        <option>Email Detailed Comparison</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 accent-blue-700"
                    />
                    <span>
                      I authorize SurakshaPrime to share personalized 2026 insurance comparisons via WhatsApp, SMS, or Call in compliance with TRAI/DPDP preferences.
                    </span>
                  </label>
                  {errors.consent && <p className="text-xs text-rose-600">{errors.consent}</p>}

                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors min-h-[46px] cursor-pointer"
                  >
                    Compare Free 2026 Quotes
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-7 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="font-display text-xl font-bold text-slate-900">
                  Quote Request Confirmed
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <strong className="text-slate-900">{name}</strong>. Your custom comparison brochure for{' '}
                  <strong className="text-blue-700">{quoteContext.planName}</strong> will be shared via {deliveryMode}.
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div className="text-left">
                    <p className="text-xs text-slate-500">Reference ID</p>
                    <p className="font-mono-num font-semibold text-sm text-slate-900">{submittedRef}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy ID</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onCloseQuote}
                  className="w-full py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
                >
                  Return to Landing Page
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. PLAN DETAILS MODAL */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
          onClick={onClosePlan}
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-heading"
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B162C] text-white px-6 py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-emerald-300">
                  {selectedPlan.category} · {selectedPlan.gstStatus} · {selectedPlan.csrBenchmark}
                </p>
                <h3 id="plan-modal-heading" className="font-display font-bold text-lg sm:text-xl mt-0.5">
                  {selectedPlan.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClosePlan}
                aria-label="Close plan details"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs text-slate-500">Indicative Rate</p>
                  <p className="font-mono-num font-semibold text-base text-blue-700 mt-1">
                    {selectedPlan.startingPrice}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs text-slate-500">Sum Insured Range</p>
                  <p className="font-mono-num font-semibold text-base text-slate-900 mt-1">
                    {selectedPlan.coverageRange}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-xs text-emerald-800">Tax Section</p>
                  <p className="font-display font-bold text-sm text-emerald-900 mt-1">
                    {selectedPlan.taxBenefit}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-display font-bold text-sm text-slate-900 mb-3">
                  2026 Inclusions &amp; Consumer Protections
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {selectedPlan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-slate-900">Advisor Guidance:</strong> {selectedPlan.advisorNote}
                </p>
                <p>
                  <strong className="text-slate-900">Key Waiting / Exclusion Note:</strong> {selectedPlan.exclusionsNote}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClosePlan();
                    onQuoteFromPlan(selectedPlan);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm min-h-[44px] cursor-pointer"
                >
                  <span>Get Personalized 2026 Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClosePlan}
                  className="py-3 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm min-h-[44px] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. BUYER'S GUIDE READER MODAL */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
          onClick={onCloseGuide}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-heading"
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B162C] text-white px-6 py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-sky-300">
                  {selectedGuide.category} · {selectedGuide.readTime} · {selectedGuide.updatedLabel}
                </p>
                <h3 id="guide-modal-heading" className="font-display font-bold text-lg sm:text-xl mt-0.5">
                  {selectedGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseGuide}
                aria-label="Close guide reader"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5 text-sm text-slate-700 leading-relaxed">
              {selectedGuide.sections.map((section) => (
                <div key={section.heading} className="space-y-2.5">
                  <h4 className="font-display font-bold text-base text-slate-900">
                    {section.heading}
                  </h4>
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                <strong className="text-slate-900">2026 Buyer Takeaway:</strong> {selectedGuide.takeaway}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onCloseGuide();
                    onQuoteFromGuide(selectedGuide);
                  }}
                  className="flex-1 py-3 px-5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm min-h-[44px] cursor-pointer"
                >
                  Compare Matching {selectedGuide.category} Plans
                </button>
                <button
                  type="button"
                  onClick={onCloseGuide}
                  className="py-3 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm min-h-[44px] cursor-pointer"
                >
                  Close Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. LEGAL, HELPLINE, ADSENSE SPECS & STANDALONE HTML EXPORT MODAL */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
          onClick={onCloseInfo}
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-heading"
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between gap-4">
              <h3 id="info-modal-heading" className="font-display font-bold text-base sm:text-lg">
                {infoModal === 'privacy' && 'Privacy Policy (DPDP Act Compliant)'}
                {infoModal === 'terms' && 'Terms of Service'}
                {infoModal === 'ads' && 'Advertisement & Google AdSense Placement Specs'}
                {infoModal === 'grievance' && 'IRDAI Grievance Redressal Desk'}
                {infoModal === 'helpline' && '24/7 Claim Concierge & Helpline'}
                {infoModal === 'export' && 'Standalone HTML Landing Page Code'}
              </h3>
              <button
                type="button"
                onClick={onCloseInfo}
                aria-label="Close information modal"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 max-h-[72vh] overflow-y-auto text-sm text-slate-600 space-y-4 leading-relaxed">
              {infoModal === 'privacy' && (
                <>
                  <p>
                    SurakshaPrime adheres to India’s Digital Personal Data Protection (DPDP) standards. Information entered in quote forms (Name, Mobile Number, Age, City, and Plan Interest) is used exclusively to generate tailored 2026 insurance comparisons.
                  </p>
                  <p>
                    We never sell personal contact lists to unauthorized third-party telemarketers. Policyholders may request erasure of their inquiry data at any time via our Grievance Desk.
                  </p>
                </>
              )}

              {infoModal === 'terms' && (
                <>
                  <p>
                    All indicative 2026 premiums, 0% GST relief calculations, IRDAI Claim Settlement Ratio summaries, and Section 80C/80D/10(10D) tax projections displayed on SurakshaPrime are educational comparison tools.
                  </p>
                  <p>
                    Final policy issuance, underwriting approval, waiting periods, and exact premium pricing remain solely with the respective IRDAI-regulated insurer.
                  </p>
                </>
              )}

              {infoModal === 'grievance' && (
                <>
                  <p>
                    If you have any concern regarding comparison information, advisor communication, or claim coordination, contact our internal Grievance Officer first:
                  </p>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1 text-slate-700">
                    <p><strong>Email:</strong> grievance@surakshaprime.in</p>
                    <p><strong>Resolution SLA:</strong> 24–48 Business Hours</p>
                  </div>
                  <p>
                    For statutory escalation against any insurer in India, file directly on IRDAI’s official{' '}
                    <a
                      href="https://bimabharosa.irdai.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 font-semibold underline"
                    >
                      Bima Bharosa Portal
                    </a>{' '}
                    or call Toll-Free <span className="font-mono-num font-semibold">155255</span> /{' '}
                    <span className="font-mono-num font-semibold">1800-4254-732</span>.
                  </p>
                </>
              )}

              {infoModal === 'helpline' && (
                <>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <p className="text-xs font-semibold text-emerald-800">24×7 Toll-Free India Claim Desk</p>
                    <p className="font-mono-num text-xl font-bold text-slate-900 mt-1">
                      1800-2026-PRIME
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Cashless Everywhere intimation · 1-hr Pre-Auth &amp; 3-hr Discharge tracking
                    </p>
                  </div>
                  <p>
                    Need immediate assistance comparing 0% GST retail plans, porting an existing policy, or filing a cashless claim? Request a callback and an advisor will connect within 15 minutes.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onCloseInfo();
                      onRequestCallback();
                    }}
                    className="w-full py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm cursor-pointer"
                  >
                    Request 15-Minute Advisor Callback
                  </button>
                </>
              )}

              {(infoModal === 'ads' || infoModal === 'export') && (
                <>
                  <p>
                    All of your ad units (<strong>728×90 Leaderboard, 320×50 Mobile Banner, 468×60 Mid-Page Banner, 300×250 Medium Rectangle, 160×600 &amp; 160×300 Skyscrapers, Pre-Footer Native Banner, and Global Network Scripts</strong>) are live on this site and pre-embedded inside the downloadable standalone HTML file.
                  </p>

                  <div className="rounded-xl bg-slate-950 text-slate-200 p-4 overflow-x-auto">
                    <pre className="font-mono-num text-[11px] leading-relaxed whitespace-pre">
                      {INTEGRATED_AD_SUMMARY}
                    </pre>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-900">
                      Export Complete Standalone HTML File (Single-File HTML5 + Live Ad Scripts + Calculator):
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={handleDownloadHtml}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm min-h-[44px] cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download .HTML File</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyHtml}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold text-xs sm:text-sm min-h-[44px] cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                        <span>Copy Full HTML Code</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={onCloseInfo}
                className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
