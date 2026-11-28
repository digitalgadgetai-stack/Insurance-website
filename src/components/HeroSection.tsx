import { useState, type FormEvent } from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { HERO_IMAGE, type PlanCategory } from '../data/insuranceData';

interface HeroSectionProps {
  onOpenQuote: (opts: {
    category: PlanCategory;
    planName: string;
    meta?: string;
    age?: number;
    city?: string;
  }) => void;
  onBrowseCategory: (category: PlanCategory) => void;
}

interface TabPreset {
  label1: string;
  options1: string[];
  label3: string;
  options3: string[];
  rate: string;
  benefitText: string;
}

const TAB_PRESETS: Record<PlanCategory, TabPreset> = {
  'Term Life': {
    label1: 'Desired Life Cover',
    options1: ['₹1 Crore (Most Popular)', '₹2 Crore (Recommended)', '₹50 Lakh', '₹5 Crore (HNI Shield)'],
    label3: 'Lifestyle Profile',
    options3: ['Non-Smoker · Zero-Cost Exit', 'Tobacco / Smoker Profile', 'Include 64 Critical Illness Rider'],
    rate: '₹495/month',
    benefitText: '0% GST Retail · Sec 80C & 10(10D)'
  },
  Health: {
    label1: 'Family Health Cover',
    options1: ['₹15 Lakh (Metro Ideal)', '₹25 Lakh (Cashless Everywhere)', '₹50 Lakh + Unlimited Restore', '₹1 Crore Super Shield'],
    label3: 'Members Covered',
    options3: ['2 Adults (Self + Spouse)', '2 Adults + 2 Children', 'Self Only (Individual)', 'Senior Parents (No 65+ Age Cap)'],
    rate: '₹720/month',
    benefitText: '0% GST Retail · Sec 80D up to ₹75K'
  },
  'Motor & EV': {
    label1: 'Vehicle Type',
    options1: ['Electric Car / SUV (EV)', 'Petrol / Hybrid Car', 'Electric Scooter / Bike', 'Petrol Two-Wheeler'],
    label3: 'Protection Add-On',
    options3: ['EV Battery + Zero-Dep + RTI', 'Zero-Dep + Engine Lock', 'Standard Comprehensive', 'Third-Party Statutory'],
    rate: '₹2,094/year',
    benefitText: 'Instant Digital Policy · Up to 50% NCB'
  },
  Savings: {
    label1: 'Monthly Contribution',
    options1: ['₹5,000 / month', '₹10,000 / month', '₹25,000 / month', '₹50,000 / month'],
    label3: 'Primary Goal',
    options3: ['Guaranteed 7.2%–7.5% Return', 'Joint-Life Retirement Pension', 'Child Higher Education', 'Tax-Free Wealth Corpus'],
    rate: 'Up to 7.5% Fixed',
    benefitText: 'Capital Protected · Sec 80C & 10(10D)*'
  }
};

const CATEGORIES: PlanCategory[] = ['Term Life', 'Health', 'Motor & EV', 'Savings'];

export default function HeroSection({ onOpenQuote, onBrowseCategory }: HeroSectionProps) {
  const [category, setCategory] = useState<PlanCategory>('Term Life');
  const [cover, setCover] = useState(TAB_PRESETS['Term Life'].options1[0]);
  const [age, setAge] = useState('30');
  const [city, setCity] = useState('Bengaluru');
  const [extra, setExtra] = useState(TAB_PRESETS['Term Life'].options3[0]);
  const [imgFailed, setImgFailed] = useState(false);

  const preset = TAB_PRESETS[category];

  const handleTabChange = (nextCat: PlanCategory) => {
    setCategory(nextCat);
    setCover(TAB_PRESETS[nextCat].options1[0]);
    setExtra(TAB_PRESETS[nextCat].options3[0]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onOpenQuote({
      category,
      planName: `${category} — ${cover}`,
      meta: `Indicative ${preset.rate} · ${extra} · ${city}`,
      age: Number(age),
      city
    });
  };

  return (
    <section id="top" className="bg-[#0B162C] text-white pt-10 pb-12 md:pt-14 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Balanced 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Headline + Bespoke Hero Photography */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium text-emerald-300 tracking-wide">
                2026 India Insurance Edition · 0% GST on Retail Health &amp; Term · IRDAI Cashless Everywhere
              </p>

              <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.35rem)] font-extrabold leading-[1.12] tracking-tight text-white">
                Protect your family with India’s clearest 2026 insurance plans.
              </h1>

              <p className="text-slate-300 text-base leading-relaxed max-w-xl">
                Compare 0% GST Zero-Cost Term Life, Unlimited-Restore Health Floaters, EV Battery Protect Motor Cover, and Guaranteed Return plans backed by verified IRDAI Claim Settlement Ratios.
              </p>
            </div>

            {/* Hero Architectural Lifestyle Photo with Measured Scrim */}
            <div className="relative rounded-2xl overflow-hidden border border-white/15 aspect-16/9 bg-slate-900">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Modern Indian family smiling together in their sunlit Mumbai apartment overlooking the Sea Link"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-800 via-blue-950 to-slate-900 flex items-center justify-center p-6 text-center">
                  <p className="font-display text-lg font-semibold text-slate-200">
                    SurakshaPrime Family Protection · India 2026
                  </p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-slate-200 font-medium">
                    Trusted by 1.4 Lakh+ Indian families · Mumbai, Bengaluru, Delhi NCR &amp; Tier-2 Cities
                  </p>
                </div>
                <p className="font-mono-num text-xs font-semibold text-emerald-300 shrink-0">
                  4.9 / 5 Verified Rating
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick Quote Card */}
          <div className="lg:col-span-6 flex">
            <div className="w-full bg-white text-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      Get live 2026 quotes
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Compare verified insurers in 30 seconds · Zero hidden fees
                    </p>
                  </div>
                </div>

                {/* Segmented Functional Category Control */}
                <div
                  className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl mb-5"
                  role="tablist"
                  aria-label="Insurance Category"
                >
                  {CATEGORIES.map((cat) => {
                    const active = cat === category;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleTabChange(cat)}
                        className={`py-2.5 px-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap truncate cursor-pointer min-h-[40px] ${
                          active
                            ? 'bg-white text-blue-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="hq-cover" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {preset.label1}
                      </label>
                      <select
                        id="hq-cover"
                        value={cover}
                        onChange={(e) => setCover(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
                      >
                        {preset.options1.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="hq-age" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Primary Insured Age
                      </label>
                      <select
                        id="hq-age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
                      >
                        <option value="25">18 – 25 Years</option>
                        <option value="30">26 – 35 Years</option>
                        <option value="40">36 – 45 Years</option>
                        <option value="50">46 – 55 Years</option>
                        <option value="65">56 – 70+ Years (No Age Cap)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="hq-city" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        City / Risk Zone
                      </label>
                      <select
                        id="hq-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
                      >
                        <option value="Bengaluru">Bengaluru (Metro)</option>
                        <option value="Mumbai">Mumbai (Metro)</option>
                        <option value="Delhi NCR">Delhi NCR (Metro)</option>
                        <option value="Hyderabad / Pune">Hyderabad / Pune</option>
                        <option value="Chennai / Kolkata">Chennai / Kolkata</option>
                        <option value="Tier 2 / Tier 3 City">Other Indian City</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="hq-extra" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {preset.label3}
                      </label>
                      <select
                        id="hq-extra"
                        value={extra}
                        onChange={(e) => setExtra(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
                      >
                        {preset.options3.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Clean Indicative Rate Readout */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-slate-500">Indicative 2026 starting rate</p>
                      <p className="font-mono-num text-lg font-semibold text-slate-900">
                        {preset.rate}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-emerald-700">{preset.benefitText}</p>
                  </div>

                  {/* Single Primary CTA + Quiet Secondary */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors whitespace-nowrap min-h-[46px] cursor-pointer"
                    >
                      <span>Compare Live Plans</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onBrowseCategory(category)}
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors whitespace-nowrap min-h-[46px] cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      <span>Browse Plans</span>
                    </button>
                  </div>
                </form>
              </div>

              <p className="text-xs text-slate-500 mt-4 pt-3 border-t border-slate-100">
                DPDP-compliant privacy · Zero unsolicited spam calls · Bima Sugam e-IA ready
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-white">99.72%</p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Top Term CSR (IRDAI FY25–26)
            </p>
          </div>
          <div>
            <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-emerald-300">0% GST</p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Individual Retail Health &amp; Term Life
            </p>
          </div>
          <div>
            <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-white">1 Hr / 3 Hr</p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              IRDAI Cashless Pre-Auth &amp; Discharge SLA
            </p>
          </div>
          <div>
            <p className="font-mono-num text-2xl sm:text-3xl font-semibold text-white">15,000+</p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Cashless Hospitals + Any Non-Network
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
