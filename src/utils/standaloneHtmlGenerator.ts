import {
  INSURANCE_PLANS,
  COMPARISON_ROWS,
  INSURER_BENCHMARKS,
  BUYER_GUIDES,
  TESTIMONIALS,
  FAQ_ITEMS
} from '../data/insuranceData';

/**
 * Generates a complete, self-contained, single-file production HTML5 landing page
 * ready for direct hosting, WordPress/Blogger embed, or Google AdSense monetization.
 */
export function buildStandaloneHtml(): string {
  const plansJson = JSON.stringify(
    INSURANCE_PLANS.map((p) => ({
      id: p.id,
      category: p.category,
      kicker: p.kicker,
      title: p.title,
      startingPrice: p.startingPrice,
      priceBasis: p.priceBasis,
      coverageRange: p.coverageRange,
      taxBenefit: p.taxBenefit,
      gstStatus: p.gstStatus,
      csrBenchmark: p.csrBenchmark,
      highlights: p.highlights,
      advisorNote: p.advisorNote
    })),
    null,
    2
  );

  const comparisonHtml = COMPARISON_ROWS.map(
    (row) => `
      <tr class="hover:bg-slate-50 transition-colors">
        <td class="py-4 px-5">
          <div class="font-semibold text-slate-900">${row.category}</div>
          <div class="text-xs text-slate-500">${row.subtitle}</div>
        </td>
        <td class="py-4 px-5 text-xs text-slate-700 leading-relaxed">${row.key2026Features}</td>
        <td class="py-4 px-5 font-mono font-semibold text-blue-700 whitespace-nowrap">${row.startingRate}</td>
        <td class="py-4 px-5 text-xs font-semibold text-emerald-700 whitespace-nowrap">${row.gstRate}</td>
        <td class="py-4 px-5 text-xs text-slate-700 whitespace-nowrap">${row.claimSla}</td>
        <td class="py-4 px-5 text-xs font-medium text-slate-900 whitespace-nowrap">${row.taxSection}</td>
        <td class="py-4 px-5 text-right">
          <button type="button" onclick="openQuoteModal('${row.planCategory}', '${row.category}')" class="px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold whitespace-nowrap">Get Quote</button>
        </td>
      </tr>`
  ).join('');

  const csrHtml = INSURER_BENCHMARKS.map(
    (item) => `
      <div class="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-4">
        <div>
          <p class="text-xs text-slate-500">${item.segment} · ${item.networkOrTurnaround}</p>
          <p class="font-semibold text-slate-900 text-sm mt-0.5">${item.insurer}</p>
          <p class="text-xs text-slate-600 mt-1">${item.highlight}</p>
        </div>
        <div class="text-right shrink-0">
          <p class="font-mono text-lg font-semibold text-emerald-700">${item.csrPercent.toFixed(2)}%</p>
          <p class="text-[11px] text-slate-500">IRDAI CSR</p>
        </div>
      </div>`
  ).join('');

  const guidesHtml = BUYER_GUIDES.map(
    (g) => `
      <article class="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
        <div>
          <p class="text-xs text-slate-500">${g.category} · ${g.readTime} · ${g.updatedLabel}</p>
          <h3 class="font-heading font-bold text-base text-slate-900 mt-2 leading-snug">${g.title}</h3>
          <p class="text-sm text-slate-600 mt-2.5 leading-relaxed">${g.excerpt}</p>
        </div>
        <button type="button" onclick="openQuoteModal('${g.category}', '${g.title.replace(/'/g, '')}')" class="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900">
          Compare Matching Plans &rarr;
        </button>
      </article>`
  ).join('');

  const testimonialsHtml = TESTIMONIALS.map(
    (t) => `
      <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-slate-200 flex flex-col justify-between">
        <div>
          <p class="text-xs font-mono text-emerald-400">${t.outcome}</p>
          <p class="text-sm leading-relaxed mt-3 text-slate-200">"${t.quote}"</p>
        </div>
        <div class="mt-5 pt-4 border-t border-slate-800">
          <p class="text-sm font-semibold text-white">${t.name}</p>
          <p class="text-xs text-slate-400">${t.role} · ${t.policy}</p>
        </div>
      </div>`
  ).join('');

  const faqHtml = FAQ_ITEMS.map(
    (f, idx) => `
      <details class="group bg-white rounded-xl border border-slate-200 p-5" ${idx === 0 ? 'open' : ''}>
        <summary class="font-heading font-semibold text-sm sm:text-base text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
          <span>${f.question}</span>
          <span class="text-slate-400 group-open:rotate-180 transition-transform">&#9662;</span>
        </summary>
        <p class="mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">${f.answer}</p>
      </details>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0B162C" />
  <title>SurakshaPrime — Compare India's Best 2026 Insurance Plans (0% GST & Cashless Everywhere)</title>
  <meta name="description" content="Compare India's top 2026 insurance plans: 0% GST Zero-Cost Term Life, IRDAI Cashless Everywhere Health Floaters, EV Battery Protect Motor Insurance, and Guaranteed Return plans with live premium & tax calculator." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'DM Sans', system-ui, sans-serif; color: #0F172A; background: #F8FAFC; }
    h1, h2, h3, h4, .font-heading { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; text-wrap: balance; }
    .font-mono { font-family: 'IBM Plex Mono', monospace; font-variant-numeric: tabular-nums; }
    .ad-slot { background: #F8FAFC; border: 1px dashed #CBD5E1; }
  </style>
  <!-- Adsterra Popunder (ID: 32529871) -->
  <script data-cfasync="false" src="https://abscloud.org/1/259ab7bb48140612b362a0edc2997339"></script>
</head>
<body class="antialiased pb-16 md:pb-0">
  <!-- 3-Zone Top Navigation Bar -->
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
      <a href="#top" class="font-heading font-extrabold text-xl tracking-tight text-slate-900 whitespace-nowrap shrink-0">
        Suraksha<span class="text-blue-700">Prime</span>
      </a>
      <nav class="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
        <a href="#plans" class="hover:text-slate-900 whitespace-nowrap">Plans</a>
        <a href="#calculator" class="hover:text-slate-900 whitespace-nowrap">Calculator</a>
        <a href="#compare" class="hover:text-slate-900 whitespace-nowrap">Compare</a>
        <a href="#guides" class="hover:text-slate-900 whitespace-nowrap">Guides</a>
        <a href="#faq" class="hover:text-slate-900 whitespace-nowrap">FAQs</a>
      </nav>
      <div class="flex items-center gap-3 shrink-0">
        <button type="button" onclick="openQuoteModal('Term Life', '2026 Smart Protection Plan')" class="px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap">
          Get Free Quote
        </button>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <main id="top">
    <!-- AD UNIT 1: ABOVE-THE-FOLD 320x50 BANNER (Immediately visible under Navbar) -->
    <section aria-label="Advertisement" class="bg-slate-950 border-b border-slate-800 py-2.5">
      <div class="max-w-7xl mx-auto px-3 flex flex-col items-center">
        <p class="text-[10px] text-slate-400 mb-1">Sponsored</p>
        <div class="flex justify-center overflow-hidden">
          <script>
            atOptions = {
              'key' : '26ffce7194597d4c8f8e38fdb660b69b',
              'format' : 'iframe',
              'height' : 50,
              'width' : 320,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="https://bauval.org/22/26ffce7194597d4c8f8e38fdb660b69b"></script>
        </div>
      </div>
    </section>

    <section class="bg-[#0B162C] text-white py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div class="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p class="text-xs sm:text-sm text-emerald-300 font-medium">
              2026 India Insurance Edition · 0% GST Retail Health &amp; Term · IRDAI Cashless Everywhere
            </p>
            <h1 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
              Protect Your Family with India's Most Transparent 2026 Insurance Plans
            </h1>
            <p class="text-slate-300 text-base leading-relaxed max-w-xl">
              Compare 0% GST Zero-Cost Term Life, Unlimited-Restore Health Floaters, EV Battery Protect Motor Cover, and Guaranteed Return plans backed by verified IRDAI Claim Settlement Ratios.
            </p>
            <div class="flex flex-wrap gap-6 pt-2 text-xs text-slate-300 border-t border-white/10">
              <span>Section 80C &amp; 80D Tax Savings</span>
              <span>1-Hr Pre-Auth · 3-Hr Discharge SLA</span>
              <span>Bima Sugam e-IA Ready</span>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="bg-white text-slate-900 rounded-2xl p-6 sm:p-7 shadow-xl border border-slate-200">
              <h2 class="font-heading text-xl font-bold text-slate-900">Get Live 2026 Quotes</h2>
              <p class="text-xs text-slate-500 mt-1 mb-5">0% GST retail rates · Compare in 30 seconds</p>
              <form id="hero-form" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Insurance Category</label>
                    <select id="hf-cat" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium">
                      <option value="Term Life">Zero-Cost Term Life (0% GST)</option>
                      <option value="Health">Family Health Floater (0% GST)</option>
                      <option value="Motor & EV">EV &amp; Zero-Dep Motor</option>
                      <option value="Savings">Guaranteed Return Annuity</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Your Age</label>
                    <select id="hf-age" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium">
                      <option value="25">18 – 25 Years</option>
                      <option value="30" selected>26 – 35 Years</option>
                      <option value="40">36 – 45 Years</option>
                      <option value="50">46 – 55 Years</option>
                      <option value="65">56+ Years (No Age Cap)</option>
                    </select>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Desired Cover</label>
                    <select id="hf-cover" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium">
                      <option value="₹1 Crore">₹1 Crore</option>
                      <option value="₹2 Crore">₹2 Crore</option>
                      <option value="₹25 Lakh">₹25 Lakh</option>
                      <option value="₹15 Lakh">₹15 Lakh</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">City</label>
                    <select id="hf-city" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium">
                      <option>Bengaluru</option>
                      <option>Mumbai</option>
                      <option>Delhi NCR</option>
                      <option>Hyderabad / Pune</option>
                      <option>Other Indian City</option>
                    </select>
                  </div>
                </div>
                <button type="submit" class="w-full py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm">
                  Compare 2026 Plans
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- 4-Column Proof Strip -->
        <div class="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p class="font-mono text-2xl font-semibold text-white">99.72%</p>
            <p class="text-xs text-slate-300 mt-1">Top Term CSR (IRDAI FY25-26)</p>
          </div>
          <div>
            <p class="font-mono text-2xl font-semibold text-emerald-400">0% GST</p>
            <p class="text-xs text-slate-300 mt-1">Individual Health &amp; Term Policies</p>
          </div>
          <div>
            <p class="font-mono text-2xl font-semibold text-white">1 Hr / 3 Hr</p>
            <p class="text-xs text-slate-300 mt-1">IRDAI Cashless Approval SLA</p>
          </div>
          <div>
            <p class="font-mono text-2xl font-semibold text-white">15,000+</p>
            <p class="text-xs text-slate-300 mt-1">Cashless Hospitals Nationwide</p>
          </div>
        </div>
      </div>
    </section>

    <!-- AD UNIT 2: HIGH-VISIBILITY NATIVE BANNER (Immediately below Hero) -->
    <section aria-label="Advertisement" class="py-5 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-[11px] text-slate-400 mb-1.5">Advertisement · Featured Recommendations</p>
        <div class="rounded-xl border border-slate-200 bg-white p-3 sm:p-4 min-h-[110px] flex items-center justify-center">
          <script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/776b36b9eec0c842694d5fb28804db4a"></script>
          <div id="container-776b36b9eec0c842694d5fb28804db4a" class="w-full"></div>
        </div>
      </div>
    </section>

    <!-- Trending 2026 Plans -->
    <section id="plans" class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p class="text-xs font-semibold text-blue-700">2026 India Portfolio</p>
            <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Trending Insurance Plans</h2>
          </div>
          <div class="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            <button type="button" onclick="filterPlans('All', this)" class="plan-tab px-3.5 py-2 rounded-md text-xs font-semibold bg-white text-slate-900 shadow-sm whitespace-nowrap">All Plans</button>
            <button type="button" onclick="filterPlans('Term Life', this)" class="plan-tab px-3.5 py-2 rounded-md text-xs font-semibold text-slate-600 whitespace-nowrap">Term Life</button>
            <button type="button" onclick="filterPlans('Health', this)" class="plan-tab px-3.5 py-2 rounded-md text-xs font-semibold text-slate-600 whitespace-nowrap">Health</button>
            <button type="button" onclick="filterPlans('Motor & EV', this)" class="plan-tab px-3.5 py-2 rounded-md text-xs font-semibold text-slate-600 whitespace-nowrap">Motor &amp; EV</button>
            <button type="button" onclick="filterPlans('Savings', this)" class="plan-tab px-3.5 py-2 rounded-md text-xs font-semibold text-slate-600 whitespace-nowrap">Savings</button>
          </div>
        </div>
        <div id="plans-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
      </div>
    </section>

    <!-- AD UNIT 3: MID-PAGE 468x60 BANNER (Between Plans & Calculator) -->
    <section aria-label="Advertisement" class="py-5 bg-slate-50 border-y border-slate-200">
      <div class="max-w-5xl mx-auto px-4 flex flex-col items-center">
        <p class="text-[11px] text-slate-400 mb-1.5">Advertisement</p>
        <div class="w-full max-w-[468px] overflow-x-auto flex justify-center">
          <script>
            atOptions = {
              'key' : '5585932eaf73d9f61e70961d3ce546a1',
              'format' : 'iframe',
              'height' : 60,
              'width' : 468,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="https://bauval.org/22/5585932eaf73d9f61e70961d3ce546a1"></script>
        </div>
      </div>
    </section>

    <!-- Live 2026 Premium, 0% GST & Tax Savings Calculator -->
    <section id="calculator" class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <p class="text-xs font-semibold text-emerald-700">Real-Time 2026 Estimator</p>
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Premium, 0% GST &amp; Tax Savings Calculator</h2>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div class="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-lg">
              <button type="button" onclick="setCalcType('term', this)" class="calc-tab py-2.5 rounded-md text-xs font-semibold bg-white text-slate-900 shadow-sm">Term Life</button>
              <button type="button" onclick="setCalcType('health', this)" class="calc-tab py-2.5 rounded-md text-xs font-semibold text-slate-600">Health</button>
              <button type="button" onclick="setCalcType('motor', this)" class="calc-tab py-2.5 rounded-md text-xs font-semibold text-slate-600">Motor / EV</button>
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold mb-2">
                <span>Primary Age (18 – 70 Years)</span>
                <span id="c-age-lbl" class="font-mono text-slate-900">30 Years</span>
              </div>
              <input id="c-age" type="range" min="18" max="70" value="30" class="w-full accent-blue-700" oninput="recalc()" />
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold mb-2">
                <span>Sum Insured / Coverage</span>
                <span id="c-cov-lbl" class="font-mono text-blue-700">₹1 Crore</span>
              </div>
              <input id="c-cov" type="range" min="5" max="200" step="5" value="100" class="w-full accent-blue-700" oninput="recalc()" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1.5">City Risk Zone</label>
                <select id="c-city" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm" onchange="recalc()">
                  <option value="metro">Metro (Tier 1)</option>
                  <option value="nonmetro">Non-Metro (Tier 2/3)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-1.5">Family Profile</label>
                <select id="c-fam" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm" onchange="recalc()">
                  <option value="1">Self Only</option>
                  <option value="2" selected>Self + Spouse</option>
                  <option value="4">2 Adults + 2 Children</option>
                  <option value="5">Family + Senior Parents (80D ₹75K)</option>
                </select>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 bg-[#0B162C] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div class="space-y-5">
              <p class="text-xs text-slate-400">2026 Indicative Retail Estimate</p>
              <div>
                <p class="text-xs text-slate-300">Estimated Monthly Premium</p>
                <p id="o-mo" class="font-mono text-4xl font-semibold mt-1">₹680</p>
                <p id="o-yr" class="text-xs text-slate-300 mt-2 font-mono">Annual (5% off): ₹7,752 / year</p>
              </div>
              <div class="pt-4 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <p class="text-xs text-emerald-300">0% GST Saved / yr</p>
                  <p id="o-gst" class="font-mono text-xl font-semibold text-emerald-300 mt-0.5">₹1,395</p>
                </div>
                <div>
                  <p class="text-xs text-sky-300">Sec 80C/80D Tax Saved</p>
                  <p id="o-tax" class="font-mono text-xl font-semibold text-sky-300 mt-0.5">₹2,326</p>
                </div>
              </div>
            </div>
            <button type="button" onclick="openQuoteModal('Term Life', 'Locked Calculator Estimate')" class="mt-8 w-full py-3.5 rounded-lg bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100">
              Lock In This Quote
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- AD UNIT 4: POST-CALCULATOR 728x90 LEADERBOARD -->
    <section aria-label="Advertisement" class="py-5 bg-slate-50 border-y border-slate-200">
      <div class="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <p class="text-[11px] text-slate-400 mb-1.5">Advertisement</p>
        <div class="w-full max-w-[728px] overflow-x-auto flex justify-center">
          <script>
            atOptions = {
              'key' : '0ec0bda9d2e9a12e1082fcc181388114',
              'format' : 'iframe',
              'height' : 90,
              'width' : 728,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="https://bauval.org/22/0ec0bda9d2e9a12e1082fcc181388114"></script>
        </div>
      </div>
    </section>

    <!-- Comparison Matrix & IRDAI CSR Benchmarks -->
    <section id="compare" class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">2026 Plan Comparison &amp; IRDAI CSR Benchmarks</h2>
        <div class="rounded-2xl border border-slate-200 overflow-hidden mb-10">
          <div class="overflow-x-auto">
            <table class="w-full min-w-[780px] text-left border-collapse">
              <thead class="bg-[#0B162C] text-white text-xs">
                <tr>
                  <th class="py-3.5 px-5 font-semibold">Category</th>
                  <th class="py-3.5 px-5 font-semibold">2026 Highlights</th>
                  <th class="py-3.5 px-5 font-semibold">Starting Rate</th>
                  <th class="py-3.5 px-5 font-semibold">GST</th>
                  <th class="py-3.5 px-5 font-semibold">Claim SLA</th>
                  <th class="py-3.5 px-5 font-semibold">Tax Benefit</th>
                  <th class="py-3.5 px-5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-sm">${comparisonHtml}</tbody>
            </table>
          </div>
        </div>
        <h3 class="font-heading text-lg font-bold text-slate-900 mb-4">Verified IRDAI Claim Settlement Ratios (FY 2025–26 Benchmarks)</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">${csrHtml}</div>
      </div>
    </section>

    <!-- 2026 Buyer's Guides + AD SLOT 3 (300x250 Medium Rectangle) -->
    <section id="guides" class="py-16 bg-slate-50 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">2026 Research &amp; Buyer's Guides</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${guidesHtml}
          <!-- AD SLOT 3: 300x250 MEDIUM RECTANGLE -->
          <aside aria-label="Advertisement" class="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col items-center justify-center min-h-[290px]">
            <p class="text-[11px] text-slate-400 mb-2">Advertisement</p>
            <script>
              atOptions = {
                'key' : 'b20d3483f794a22abfcc8f1bb14de6c8',
                'format' : 'iframe',
                'height' : 250,
                'width' : 300,
                'params' : {}
              };
            </script>
            <script data-cfasync="false" src="https://bauval.org/22/b20d3483f794a22abfcc8f1bb14de6c8"></script>
          </aside>
        </div>
      </div>
    </section>

    <!-- Policyholder Stories -->
    <section class="py-16 bg-[#0B162C] text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold mb-8">Verified Policyholder Claim Outcomes</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">${testimonialsHtml}</div>
      </div>
    </section>

    <!-- FAQs + 160x600 & 160x300 Vertical Banners (Visible on Desktop & Mobile) -->
    <section id="faq" class="py-16 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col xl:flex-row items-center xl:items-start justify-center gap-8">
        <!-- Left Skyscraper 160x600 -->
        <aside aria-label="Advertisement" class="order-2 xl:order-1 flex flex-col items-center shrink-0 w-[170px]">
          <p class="text-[10px] text-slate-400 mb-1.5">Advertisement</p>
          <script>
            atOptions = {
              'key' : 'fa81d15f7691a6303f7e7581ac293fbd',
              'format' : 'iframe',
              'height' : 600,
              'width' : 160,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="https://bauval.org/22/fa81d15f7691a6303f7e7581ac293fbd"></script>
        </aside>

        <div class="order-1 xl:order-2 flex-1 w-full max-w-4xl min-w-0">
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">Frequently Asked Questions (2026)</h2>
          <div class="space-y-3">${faqHtml}</div>
        </div>

        <!-- Right Vertical Banner 160x300 -->
        <aside aria-label="Advertisement" class="order-3 flex flex-col items-center shrink-0 w-[170px]">
          <p class="text-[10px] text-slate-400 mb-1.5">Advertisement</p>
          <script>
            atOptions = {
              'key' : 'cb24b49de4cb0f7aab13e33c4121e02e',
              'format' : 'iframe',
              'height' : 300,
              'width' : 160,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="https://bauval.org/22/cb24b49de4cb0f7aab13e33c4121e02e"></script>
        </aside>
      </div>
    </section>
  </main>

  <!-- Quiet Regulatory Footer -->
  <footer class="bg-slate-950 text-slate-400 py-12 text-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <span class="font-heading font-bold text-lg text-white">Suraksha<span class="text-sky-400">Prime</span></span>
        <div class="flex flex-wrap gap-6">
          <a href="#plans" class="hover:text-white">Plans</a>
          <a href="#calculator" class="hover:text-white">Calculator</a>
          <a href="#compare" class="hover:text-white">IRDAI CSR</a>
          <a href="https://irdai.gov.in" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:underline">IRDAI Official Website</a>
          <a href="https://bimabharosa.irdai.gov.in" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline">Bima Bharosa Portal</a>
        </div>
      </div>
      <p class="leading-relaxed">
        Disclaimer: Insurance is the subject matter of solicitation. Indicative 2026 premiums, 0% GST exemptions on individual retail health &amp; life policies, IRDAI CSR figures, and Section 80C/80D/10(10D) tax estimates are provided for educational comparison. Always read the official Policy Brochure and Customer Information Sheet (CIS) carefully before concluding a sale.
      </p>
      <p>© 2026 SurakshaPrime InsurTech Services. All rights reserved.</p>
    </div>
  </footer>

  <!-- Quote Modal -->
  <div id="q-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-slate-950/70">
    <div class="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <p id="qm-cat" class="text-xs font-semibold text-blue-700">Term Life</p>
          <h3 id="qm-title" class="font-heading font-bold text-lg text-slate-900">Request Free 2026 Quote</h3>
        </div>
        <button type="button" onclick="closeQuoteModal()" class="text-slate-400 hover:text-slate-900 text-xl">&times;</button>
      </div>
      <form id="q-form" class="space-y-3">
        <input id="q-name" type="text" required placeholder="Full Name" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm" />
        <input id="q-phone" type="tel" maxlength="10" required placeholder="10-digit Indian Mobile Number" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm" />
        <p id="q-err" class="text-xs text-rose-600 hidden">Please enter a valid name and 10-digit Indian mobile number.</p>
        <button type="submit" class="w-full py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm">Get Quote Comparison</button>
      </form>
      <div id="q-ok" class="hidden text-center py-4 space-y-2">
        <p class="font-heading font-bold text-emerald-700">Quote Request Confirmed</p>
        <p id="q-ref" class="font-mono text-sm text-slate-800"></p>
      </div>
    </div>
  </div>

  <!-- Adsterra Social Bar (ID: 32529870) -->
  <script data-cfasync="false" src="https://bauval.org/14/bdc4844ca0e5ad0fb280e542d8a5ba7f"></script>

  <script>
    const PLANS = ${plansJson};
    let calcType = 'term';

    function renderPlans(cat) {
      const list = cat === 'All' ? PLANS : PLANS.filter(p => p.category === cat);
      document.getElementById('plans-grid').innerHTML = list.map(p => \`
        <article class="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
          <div>
            <p class="text-xs text-slate-500">\${p.category} · \${p.gstStatus} · \${p.taxBenefit}</p>
            <h3 class="font-heading font-bold text-lg text-slate-900 mt-2">\${p.title}</h3>
            <p class="font-mono text-xl font-semibold text-blue-700 mt-2">\${p.startingPrice} <span class="font-sans text-xs font-normal text-slate-500">(\${p.priceBasis})</span></p>
            <ul class="mt-4 space-y-2 text-xs text-slate-700">
              \${p.highlights.map(h => '<li>• ' + h + '</li>').join('')}
            </ul>
          </div>
          <button type="button" onclick="openQuoteModal('\${p.category}', '\${p.title.replace(/'/g, '')}')" class="mt-6 w-full py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold">
            Get Free Quote
          </button>
        </article>
      \`).join('');
    }

    function filterPlans(cat, btn) {
      document.querySelectorAll('.plan-tab').forEach(b => {
        b.className = 'plan-tab px-3.5 py-2 rounded-md text-xs font-semibold text-slate-600 whitespace-nowrap';
      });
      btn.className = 'plan-tab px-3.5 py-2 rounded-md text-xs font-semibold bg-white text-slate-900 shadow-sm whitespace-nowrap';
      renderPlans(cat);
    }

    function setCalcType(t, btn) {
      calcType = t;
      document.querySelectorAll('.calc-tab').forEach(b => {
        b.className = 'calc-tab py-2.5 rounded-md text-xs font-semibold text-slate-600';
      });
      btn.className = 'calc-tab py-2.5 rounded-md text-xs font-semibold bg-white text-slate-900 shadow-sm';
      recalc();
    }

    function recalc() {
      const age = Number(document.getElementById('c-age').value);
      const cov = Number(document.getElementById('c-cov').value);
      const metro = document.getElementById('c-city').value === 'metro';
      const fam = Number(document.getElementById('c-fam').value);
      document.getElementById('c-age-lbl').textContent = age + ' Years';
      document.getElementById('c-cov-lbl').textContent = cov >= 100 ? '₹' + (cov / 100) + ' Crore' : '₹' + cov + ' Lakh';
      let mo = 500, annual = 6000, gstSaved = 0, taxSaved = 0;
      if (calcType === 'term') {
        mo = Math.max(360, Math.round(495 * Math.pow(1.05, Math.max(0, age - 25)) * (cov / 100) * (metro ? 1 : 0.96)));
        annual = Math.round(mo * 12 * 0.95);
        gstSaved = Math.round(annual * 0.18);
        taxSaved = Math.round(Math.min(annual, 150000) * 0.30);
      } else if (calcType === 'health') {
        const famM = {1:1, 2:1.45, 4:1.9, 5:2.5}[fam] || 1.45;
        mo = Math.max(460, Math.round(430 * Math.pow(1.044, Math.max(0, age - 25)) * (0.65 + Math.pow(cov / 10, 0.5) * 0.5) * famM * (metro ? 1.16 : 0.94)));
        annual = Math.round(mo * 12 * 0.95);
        gstSaved = Math.round(annual * 0.18);
        taxSaved = Math.round(Math.min(annual, fam === 5 || age >= 60 ? 75000 : 25000) * 0.30);
      } else {
        annual = Math.max(4890, Math.round(Math.min(75, Math.max(5, cov * 0.35)) * 100000 * 0.022 * (metro ? 1.12 : 0.95)));
        mo = Math.round(annual / 12);
        gstSaved = 0;
        taxSaved = Math.round(annual * 0.25);
      }
      document.getElementById('o-mo').textContent = '₹' + mo.toLocaleString('en-IN');
      document.getElementById('o-yr').textContent = 'Annual (5% off): ₹' + annual.toLocaleString('en-IN') + ' / year';
      document.getElementById('o-gst').textContent = '₹' + gstSaved.toLocaleString('en-IN');
      document.getElementById('o-tax').textContent = '₹' + taxSaved.toLocaleString('en-IN');
    }

    function openQuoteModal(cat, title) {
      document.getElementById('qm-cat').textContent = cat;
      document.getElementById('qm-title').textContent = title;
      document.getElementById('q-form').classList.remove('hidden');
      document.getElementById('q-ok').classList.add('hidden');
      document.getElementById('q-err').classList.add('hidden');
      const m = document.getElementById('q-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }
    function closeQuoteModal() {
      const m = document.getElementById('q-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    document.getElementById('hero-form').addEventListener('submit', function(e) {
      e.preventDefault();
      openQuoteModal(document.getElementById('hf-cat').value, document.getElementById('hf-cover').value + ' — ' + document.getElementById('hf-city').value);
    });

    document.getElementById('q-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('q-name').value.trim();
      const phone = document.getElementById('q-phone').value.replace(/\\D/g, '');
      if (name.length < 2 || !/^[6-9]\\d{9}$/.test(phone)) {
        document.getElementById('q-err').classList.remove('hidden');
        return;
      }
      document.getElementById('q-form').classList.add('hidden');
      document.getElementById('q-ok').classList.remove('hidden');
      document.getElementById('q-ref').textContent = 'Reference ID: SP-2026-' + Math.floor(10000 + Math.random() * 89999);
    });

    renderPlans('All');
    recalc();
  </script>
</body>
</html>`;
}
