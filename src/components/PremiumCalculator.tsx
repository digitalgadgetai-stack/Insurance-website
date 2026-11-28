import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PlanCategory } from '../data/insuranceData';

interface PremiumCalculatorProps {
  onLockQuote: (opts: {
    category: PlanCategory;
    planName: string;
    meta: string;
    age: number;
  }) => void;
}

type CalcMode = 'term' | 'health' | 'motor';

function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function formatCover(lakhs: number): string {
  if (lakhs >= 100) {
    const cr = lakhs / 100;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/0$/, '')} Crore`;
  }
  return `₹${lakhs} Lakh`;
}

export default function PremiumCalculator({ onLockQuote }: PremiumCalculatorProps) {
  const [mode, setMode] = useState<CalcMode>('term');
  const [age, setAge] = useState(30);
  const [coverLakhs, setCoverLakhs] = useState(100);
  const [optB, setOptB] = useState(false); // Term/Health: Smoker, Motor: EV
  const [isMetro, setIsMetro] = useState(true);
  const [familySize, setFamilySize] = useState(2);

  const handleModeChange = (nextMode: CalcMode) => {
    setMode(nextMode);
    if (nextMode === 'motor') {
      setCoverLakhs(25);
    } else if (nextMode === 'health' && coverLakhs > 100) {
      setCoverLakhs(25);
    } else if (nextMode === 'term' && coverLakhs < 50) {
      setCoverLakhs(100);
    }
  };

  const result = useMemo(() => {
    let monthly = 0;
    let annual = 0;
    let gstSavedAnnual = 0;
    let taxSavingAnnual = 0;
    let label = '';
    let taxTitle = '';
    let taxNote = '';
    let netShare = 60;
    let gstShare = 15;
    let taxShare = 25;

    if (mode === 'term') {
      const ageFactor = Math.pow(1.05, Math.max(0, age - 25));
      const coverFactor = coverLakhs / 100;
      const smokerMult = optB ? 1.52 : 1.0;
      const cityMult = isMetro ? 1.0 : 0.96;
      monthly = Math.max(360, Math.round(495 * ageFactor * coverFactor * smokerMult * cityMult));
      annual = Math.round(monthly * 12 * 0.95);
      gstSavedAnnual = Math.round(annual * 0.18); // 0% GST vs prior 18% GST
      taxSavingAnnual = Math.round(Math.min(annual, 150000) * 0.3);
      label = 'Zero-Cost Term Estimate · 0% GST Retail';
      taxTitle = 'Section 80C Tax Saving';
      taxNote = '30% slab (Old Regime) · Tax-free payout u/s 10(10D)';
      netShare = 57;
      gstShare = 16;
      taxShare = 27;
    } else if (mode === 'health') {
      const ageFactor = Math.pow(1.044, Math.max(0, age - 25));
      const coverFactor = 0.64 + Math.pow(coverLakhs / 10, 0.5) * 0.52;
      const famMult = [1.0, 1.46, 1.7, 1.9, 2.52][familySize - 1] ?? 1.46;
      const cityMult = isMetro ? 1.16 : 0.94;
      const smokerMult = optB ? 1.1 : 1.0;
      monthly = Math.max(460, Math.round(430 * ageFactor * coverFactor * famMult * cityMult * smokerMult));
      annual = Math.round(monthly * 12 * 0.95);
      gstSavedAnnual = Math.round(annual * 0.18);
      const cap80D = familySize === 5 || age >= 60 ? 75000 : 25000;
      taxSavingAnnual = Math.round(Math.min(annual, cap80D) * 0.3);
      label = 'Cashless Everywhere Estimate · 0% GST';
      taxTitle = 'Section 80D Tax Saving';
      taxNote =
        cap80D === 75000
          ? 'Includes ₹50,000 senior citizen parent deduction'
          : 'Up to ₹25,000 limit (add senior parents for ₹75,000)';
      netShare = 56;
      gstShare = 17;
      taxShare = 27;
    } else {
      const effectiveIdvLakhs = Math.min(75, Math.max(5, coverLakhs * 0.35));
      const rate = optB ? 0.0235 : 0.0205;
      const zoneMult = isMetro ? 1.12 : 0.95;
      const expFactor = age >= 30 ? 0.94 : 1.05;
      annual = Math.max(4890, Math.round(effectiveIdvLakhs * 100000 * rate * zoneMult * expFactor));
      monthly = Math.round(annual / 12);
      gstSavedAnnual = 0;
      taxSavingAnnual = Math.round(annual * 0.25);
      label = optB ? 'EV + Battery & Charger Protect' : 'Zero-Dep Comprehensive Motor';
      taxTitle = 'Est. NCB & Zero-Dep Savings';
      taxNote = 'Projected annual claim protection with 20%–50% NCB';
      netShare = 72;
      gstShare = 8;
      taxShare = 20;
    }

    const effectiveMonthly = Math.max(150, Math.round((annual - taxSavingAnnual) / 12));

    return {
      monthly,
      annual,
      gstSavedAnnual,
      taxSavingAnnual,
      effectiveMonthly,
      label,
      taxTitle,
      taxNote,
      netShare,
      gstShare,
      taxShare
    };
  }, [mode, age, coverLakhs, optB, isMetro, familySize]);

  const handleLock = () => {
    const catMap: Record<CalcMode, PlanCategory> = {
      term: 'Term Life',
      health: 'Health',
      motor: 'Motor & EV'
    };
    onLockQuote({
      category: catMap[mode],
      planName: `${catMap[mode]} — ${formatCover(coverLakhs)} Cover`,
      meta: `Locked Estimate: ${formatINR(result.monthly)}/mo · Age ${age} · ${
        isMetro ? 'Metro' : 'Non-Metro'
      }`,
      age
    });
  };

  return (
    <section id="calculator" className="py-14 md:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-sm font-semibold text-emerald-700">
            Real-Time 2026 Estimator · Includes 0% GST Retail Relief
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-1.5">
            Premium, 0% GST &amp; tax savings calculator
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Adjust age, sum insured, city zone, and family composition to see your indicative 2026 premium, direct 0% GST savings compared to prior 18% rates, and Section 80C / 80D tax deductions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Controls Surface */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            {/* Insurance Mode Selector */}
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                01. Insurance Type
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
                {(
                  [
                    { id: 'term', label: 'Term Life' },
                    { id: 'health', label: 'Health' },
                    { id: 'motor', label: 'Motor / EV' }
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleModeChange(item.id)}
                    className={`py-2.5 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap min-h-[42px] cursor-pointer ${
                      mode === item.id
                        ? 'bg-white text-blue-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Age Slider (Up to 70 reflecting IRDAI's removal of 65+ cap) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="sp-age-slider" className="text-xs font-semibold text-slate-600">
                  02. Primary Insured Age (No 65+ Entry Cap)
                </label>
                <span className="font-mono-num text-sm font-semibold text-slate-900">
                  {age} Years
                </span>
              </div>
              <input
                id="sp-age-slider"
                type="range"
                min={18}
                max={70}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="sp-slider"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-mono-num">
                <span>18</span>
                <span>35</span>
                <span>55</span>
                <span>70</span>
              </div>
            </div>

            {/* Cover Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="sp-cover-slider" className="text-xs font-semibold text-slate-600">
                  {mode === 'motor'
                    ? '03. Vehicle Insured Declared Value / Liability'
                    : '03. Coverage Sum Insured'}
                </label>
                <span className="font-mono-num text-sm font-semibold text-blue-700">
                  {formatCover(coverLakhs)}
                </span>
              </div>
              <input
                id="sp-cover-slider"
                type="range"
                min={5}
                max={200}
                step={5}
                value={coverLakhs}
                onChange={(e) => setCoverLakhs(Number(e.target.value))}
                className="sp-slider"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-mono-num">
                <span>₹5L</span>
                <span>₹50L</span>
                <span>₹1Cr</span>
                <span>₹2Cr</span>
              </div>
            </div>

            {/* Two Clean Segmented Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2">
                  {mode === 'motor' ? '04. Powertrain Type' : '04. Tobacco / Smoker Status'}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setOptB(false)}
                    className={`py-2 rounded-lg text-xs font-semibold transition-colors min-h-[40px] cursor-pointer ${
                      !optB ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {mode === 'motor' ? 'Petrol / Hybrid' : 'Non-Smoker'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOptB(true)}
                    className={`py-2 rounded-lg text-xs font-semibold transition-colors min-h-[40px] cursor-pointer ${
                      optB ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {mode === 'motor' ? 'Electric (EV)' : 'Smoker'}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2">
                  05. City Medical / Risk Zone
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setIsMetro(true)}
                    className={`py-2 rounded-lg text-xs font-semibold transition-colors min-h-[40px] cursor-pointer ${
                      isMetro ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Metro (Tier 1)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMetro(false)}
                    className={`py-2 rounded-lg text-xs font-semibold transition-colors min-h-[40px] cursor-pointer ${
                      !isMetro ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Non-Metro
                  </button>
                </div>
              </div>
            </div>

            {/* Family Composition */}
            <div>
              <label htmlFor="sp-family-select" className="block text-xs font-semibold text-slate-600 mb-2">
                06. Members Covered / Family Profile
              </label>
              <select
                id="sp-family-select"
                value={familySize}
                onChange={(e) => setFamilySize(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
              >
                <option value={1}>Self Only (Individual)</option>
                <option value={2}>Self + Spouse (2 Adults)</option>
                <option value={3}>2 Adults + 1 Child</option>
                <option value={4}>2 Adults + 2 Children</option>
                <option value={5}>Family + Senior Citizen Parents (Extra Sec 80D)</option>
              </select>
            </div>
          </div>

          {/* Right Output Anchor Card */}
          <div className="lg:col-span-5 bg-[#0B162C] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-emerald-300">{result.label}</p>
                <p className="text-xs text-slate-400 mt-4">Estimated Monthly Premium</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-mono-num text-4xl sm:text-5xl font-semibold text-white tracking-tight">
                    {formatINR(result.monthly)}
                  </span>
                  <span className="text-sm text-slate-300">/ month</span>
                </div>
                <p className="font-mono-num text-xs sm:text-sm text-slate-300 mt-2.5">
                  Annual plan (5% mode discount):{' '}
                  <span className="text-white font-semibold">{formatINR(result.annual)} / yr</span>
                </p>
              </div>

              {/* Direct 0% GST + Tax Savings Breakdown */}
              <div className="pt-5 border-t border-white/10 space-y-4">
                {mode !== 'motor' && (
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-emerald-300">
                        Direct 0% GST Relief (vs prior 18%)
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Individual retail health &amp; term policy exemption
                      </p>
                    </div>
                    <p className="font-mono-num text-lg font-semibold text-emerald-300 shrink-0">
                      {formatINR(result.gstSavedAnnual)}/yr
                    </p>
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-sky-300">{result.taxTitle}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{result.taxNote}</p>
                  </div>
                  <p className="font-mono-num text-lg font-semibold text-sky-300 shrink-0">
                    {formatINR(result.taxSavingAnnual)}/yr
                  </p>
                </div>
              </div>

              {/* Clean Cost Allocation Bar */}
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Effective monthly cost after tax benefit</span>
                  <span className="font-mono-num font-semibold text-white">
                    {formatINR(result.effectiveMonthly)}/mo
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden flex">
                  <div
                    className="h-full bg-blue-500 transition-all duration-200"
                    style={{ width: `${result.netShare}%` }}
                  />
                  <div
                    className="h-full bg-emerald-400 transition-all duration-200"
                    style={{ width: `${result.gstShare}%` }}
                  />
                  <div
                    className="h-full bg-sky-400 transition-all duration-200"
                    style={{ width: `${result.taxShare}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span>Net Premium</span>
                  <span>0% GST Relief</span>
                  <span>Tax / NCB Offset</span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={handleLock}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm transition-colors min-h-[46px] cursor-pointer"
              >
                <span>Lock In This Quote &amp; Compare Insurers</span>
                <ArrowRight className="w-4 h-4 text-blue-700" aria-hidden="true" />
              </button>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Indicative 2026 figures for educational comparison. Exact premium depends on insurer underwriting and medical/vehicle inspection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
