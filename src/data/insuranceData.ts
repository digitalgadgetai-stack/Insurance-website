export type PlanCategory = 'Term Life' | 'Health' | 'Motor & EV' | 'Savings';

export interface InsurancePlan {
  id: string;
  category: PlanCategory;
  kicker: string;
  title: string;
  startingPrice: string;
  priceBasis: string;
  coverageRange: string;
  taxBenefit: string;
  gstStatus: string;
  csrBenchmark: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  exclusionsNote: string;
  advisorNote: string;
}

export interface InsurerBenchmark {
  insurer: string;
  segment: 'Term Life' | 'Health';
  csrPercent: number;
  highlight: string;
  networkOrTurnaround: string;
}

export interface ComparisonRow {
  category: string;
  planCategory: PlanCategory;
  subtitle: string;
  key2026Features: string;
  startingRate: string;
  gstRate: string;
  claimSla: string;
  taxSection: string;
}

export interface BuyerGuide {
  id: string;
  category: PlanCategory;
  readTime: string;
  updatedLabel: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  takeaway: string;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  city: string;
  policy: string;
  outcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_indian_family_1795849103573.jpg';

export const INSURANCE_PLANS: InsurancePlan[] = [
  {
    id: 'term-zero-cost',
    category: 'Term Life',
    kicker: 'Most chosen · 0% GST Retail',
    title: '₹1 Cr – ₹2 Cr Zero-Cost Term Life',
    startingPrice: '₹495/mo',
    priceBasis: 'Age 25 non-smoker · 0% GST retail rate',
    coverageRange: '₹1 Cr – ₹5 Cr',
    taxBenefit: 'Sec 80C & 10(10D)',
    gstStatus: '0% GST (Individual Retail)',
    csrBenchmark: '99.5% – 99.7% IRDAI CSR',
    image: '/src/assets/images/plan_term_life_1795849101362.jpg',
    imageAlt: 'Young Indian couple planning long-term family protection at home',
    highlights: [
      'Special Exit Value returns 100% of total base premiums at age 55–65',
      '0% GST on individual retail term premiums (18% direct cost reduction)',
      'Optional 64-ailment Critical Illness and Accidental Disability riders',
      '1-day express nominee advance payout up to ₹5 Lakh on claim intimation'
    ],
    exclusionsNote: 'Suicide exclusion applies during the first 12 policy months; full disclosure of health and tobacco history is required at onboarding.',
    advisorNote: 'Choose a cover equal to 15x annual income plus outstanding home loans. A pure term policy with a free Special Exit window costs 40%–45% less than traditional Return-of-Premium (TROP) plans.'
  },
  {
    id: 'health-cashless-everywhere',
    category: 'Health',
    kicker: 'IRDAI 2026 Compliant · 0% GST',
    title: 'Family Health Floater (Cashless Everywhere)',
    startingPrice: '₹720/mo',
    priceBasis: '₹15 Lakh cover · 2 Adults · 0% GST',
    coverageRange: '₹10 Lakh – ₹1 Cr',
    taxBenefit: 'Sec 80D up to ₹75,000',
    gstStatus: '0% GST (Individual Retail)',
    csrBenchmark: '96.0% – 99.0% Health CSR',
    image: '/src/assets/images/plan_health_floater_1795849105729.jpg',
    imageAlt: 'Indian doctor speaking reassuringly with a couple in a bright hospital consultation lounge',
    highlights: [
      'Cashless Everywhere: 1-hour pre-auth & 3-hour final discharge under IRDAI SLA',
      'Zero room rent sub-limits + unlimited annual sum insured restoration',
      'Max 36-month PED waiting period, 5-year moratorium & no 65+ entry age cap',
      '100% non-payable consumables (gloves, PPE, syringes) & annual health checkups'
    ],
    exclusionsNote: 'Standard 30-day initial waiting period applies for non-accidental illnesses; specific procedures carry a 24-month waiting window.',
    advisorNote: 'Always verify Zero Room Rent Capping and Consumables Cover before comparing price. In Indian metro hospitals, consumables alone account for 12%–18% of total discharge bills.'
  },
  {
    id: 'health-super-topup',
    category: 'Health',
    kicker: 'Inflation Shield · High Value',
    title: '₹1 Crore Super Top-Up Health Shield',
    startingPrice: '₹240/mo',
    priceBasis: '₹90L cover above ₹10L deductible',
    coverageRange: '₹25 Lakh – ₹1 Cr',
    taxBenefit: 'Sec 80D Eligible',
    gstStatus: '0% GST (Individual Retail)',
    csrBenchmark: '95.6% – 98.5% Health CSR',
    image: '/src/assets/images/guide_medical_care_1795849108791.jpg',
    imageAlt: 'Modern medical wellness and consultation office overlooking greenery',
    highlights: [
      'Upgrades family coverage to ₹1 Crore against ~14% annual medical inflation',
      'Aggregate annual deductible triggers across multiple hospitalisations in a year',
      'Stacks cleanly over employer group mediclaim or your personal base floater',
      'Covers robotic surgery, modern cancer therapies & organ donor expenses'
    ],
    exclusionsNote: 'Claim payout activates only after cumulative eligible hospital bills in a policy year cross the chosen deductible threshold.',
    advisorNote: 'Pairing a ₹10 Lakh personal base floater with a ₹90 Lakh Super Top-Up delivers full ₹1 Crore tertiary hospital coverage at less than one-third the cost of a standalone ₹1 Cr base plan.'
  },
  {
    id: 'motor-ev-zerodep',
    category: 'Motor & EV',
    kicker: 'EV Ready · Instant Digital Policy',
    title: 'EV Battery & Zero-Dep Motor Cover',
    startingPrice: '₹2,094/yr',
    priceBasis: 'Two-wheelers from ₹2,094/yr · Cars from ₹5,290/yr',
    coverageRange: '100% IDV + Battery',
    taxBenefit: 'Up to 50% NCB Transfer',
    gstStatus: 'Standard Motor Tariff',
    csrBenchmark: '9,500+ Cashless Garages',
    image: '/src/assets/images/plan_ev_motor_1795849103178.jpg',
    imageAlt: 'Modern electric SUV charging at a residential wall charger at twilight',
    highlights: [
      'Dedicated EV Battery Pack, BMS, Drive Motor & Home Wall-Charger cover',
      'Zero Depreciation (Bumper-to-Bumper) + Monsoon Hydrostatic Lock protection',
      '24×7 Flatbed Roadside Assistance & emergency mobile EV charging rescue',
      'Return-to-Invoice (RTI) add-on & instant CKYC digital policy issuance'
    ],
    exclusionsNote: 'Battery capacity degradation from normal wear-and-tear is excluded; accidental short-circuit, surge, and water ingression are covered with Battery Protect.',
    advisorNote: 'An EV battery makes up 35%–45% of the vehicle price. Never settle for a standard petrol-car comprehensive policy that omits electrical surge and monsoon water-ingression clauses.'
  },
  {
    id: 'savings-guaranteed-annuity',
    category: 'Savings',
    kicker: 'Capital Protected · Fixed Income',
    title: 'Guaranteed Return & Retirement Annuity',
    startingPrice: '₹5,000/mo',
    priceBasis: 'Flexible 5–12 year payment tenure',
    coverageRange: '10x Life + Lifelong Pension',
    taxBenefit: 'Sec 80C & 10(10D)*',
    gstStatus: '0% GST (Eligible Retail)',
    csrBenchmark: '99.3%+ Life Insurer CSR',
    image: '/src/assets/images/plan_retirement_wealth_1795849102458.jpg',
    imageAlt: 'Indian senior couple enjoying morning tea peacefully on a garden veranda',
    highlights: [
      'Lock in fixed, market-insulated returns up to 7.1%–7.5% p.a. equivalent',
      'Joint-life lifelong pension option guaranteeing 100% spouse income continuity',
      'Built-in life cover with 100% Return of Purchase Price option for nominees',
      'Zero reinvestment risk against future bank fixed-deposit rate cuts'
    ],
    exclusionsNote: 'Section 10(10D) tax-free maturity on non-ULIP savings policies applies to aggregate annual premiums up to ₹5 Lakh per financial year.',
    advisorNote: 'Best suited for the debt-allocation slice of a retirement portfolio where predictability matters more than equity volatility.'
  },
  {
    id: 'health-critical-illness',
    category: 'Health',
    kicker: 'Lump-Sum Income Guard · 0% GST',
    title: 'Critical Illness & Cancer Guard',
    startingPrice: '₹365/mo',
    priceBasis: '₹25 Lakh lump-sum payout · Age 30',
    coverageRange: '₹15 Lakh – ₹1 Cr',
    taxBenefit: 'Sec 80D Eligible',
    gstStatus: '0% GST (Individual Retail)',
    csrBenchmark: '97.0%+ Major Claim Payout',
    image: '/src/assets/images/plan_health_floater_1795849105729.jpg',
    imageAlt: 'Specialist physician discussing diagnosis and recovery coverage with family',
    highlights: [
      '100% tax-free lump-sum cash paid directly to bank upon diagnosis — no bills required',
      'Covers 64+ major conditions: Cancer, Coronary Bypass, Stroke & Organ Failure',
      'Covers home EMIs, recovery sabbatical income loss & global second opinions',
      'Available as a standalone fixed-benefit shield or attached to Term Life'
    ],
    exclusionsNote: 'A standard 90-day initial waiting period and 14–30 day survival period after first diagnosis apply depending on the insurer.',
    advisorNote: 'Indemnity health insurance only reimburses hospital invoices. Critical Illness cover protects your family’s monthly household cashflow during a 6–12 month recovery break.'
  }
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Zero-Cost Term Life',
    planCategory: 'Term Life',
    subtitle: '₹1 Cr – ₹5 Cr Life Cover',
    key2026Features: 'Special Exit Value (100% premium return), 64 Critical Illness rider, 1-day nominee advance',
    startingRate: '₹495 / mo',
    gstRate: '0% GST',
    claimSla: '24–72 Hours',
    taxSection: 'Sec 80C & 10(10D)'
  },
  {
    category: 'Family Health Floater',
    planCategory: 'Health',
    subtitle: '₹10L – ₹1 Cr Indemnity',
    key2026Features: 'Cashless Everywhere, Zero Room Cap, Unlimited Restore, 3-yr max PED, No 65+ age cap',
    startingRate: '₹720 / mo',
    gstRate: '0% GST',
    claimSla: '1 Hr Pre-Auth / 3 Hr Discharge',
    taxSection: 'Sec 80D (Up to ₹75K)'
  },
  {
    category: 'Super Top-Up Shield',
    planCategory: 'Health',
    subtitle: '₹25L – ₹1 Cr Deductible Cover',
    key2026Features: 'Aggregate annual deductible, stacks over corporate mediclaim, beats 14% medical inflation',
    startingRate: '₹240 / mo',
    gstRate: '0% GST',
    claimSla: '1 Hr Pre-Auth',
    taxSection: 'Sec 80D Eligible'
  },
  {
    category: 'EV & Zero-Dep Motor',
    planCategory: 'Motor & EV',
    subtitle: 'EVs, Cars & Two-Wheelers',
    key2026Features: 'Battery & Charger Protect, Zero Dep, Hydrostatic Lock, Flatbed EV RSA, RTI',
    startingRate: '₹2,094 / yr',
    gstRate: 'Standard',
    claimSla: 'Same-Day Digital Survey',
    taxSection: 'Up to 50% NCB'
  },
  {
    category: 'Guaranteed Return Annuity',
    planCategory: 'Savings',
    subtitle: 'Fixed Pension & Wealth',
    key2026Features: 'Locked 7.1%–7.5% p.a. fixed returns, Joint-Life spouse pension, 100% capital safety',
    startingRate: '₹5,000 / mo',
    gstRate: '0% GST*',
    claimSla: 'Automated ECS Credit',
    taxSection: 'Sec 80C & 10(10D)*'
  }
];

export const INSURER_BENCHMARKS: InsurerBenchmark[] = [
  {
    insurer: 'HDFC Life Insurance',
    segment: 'Term Life',
    csrPercent: 99.72,
    highlight: 'Industry-leading claim volume & digital settlement',
    networkOrTurnaround: '1-Day Express Claim Option'
  },
  {
    insurer: 'Bandhan Life Insurance',
    segment: 'Term Life',
    csrPercent: 99.60,
    highlight: 'Strong digital-first pure term underwriting',
    networkOrTurnaround: '24–48 Hr Digital Payout'
  },
  {
    insurer: 'Tata AIA Life Insurance',
    segment: 'Term Life',
    csrPercent: 99.50,
    highlight: 'High Amount Settlement Ratio & wellness rewards',
    networkOrTurnaround: 'Dedicated Nominee Desk'
  },
  {
    insurer: 'Axis Max Life & ICICI Prudential',
    segment: 'Term Life',
    csrPercent: 99.35,
    highlight: 'Consistent 5-year CSR above 99.2% with Special Exit plans',
    networkOrTurnaround: '1-Day InstaClaim Eligible'
  },
  {
    insurer: 'Go Digit General Insurance',
    segment: 'Health',
    csrPercent: 99.00,
    highlight: 'Paperless claim workflows & transparent policy wording',
    networkOrTurnaround: '16,400+ Cashless Hospitals'
  },
  {
    insurer: 'HDFC ERGO General Insurance',
    segment: 'Health',
    csrPercent: 97.80,
    highlight: 'Low complaint volume & 100% consumables restore plans',
    networkOrTurnaround: '15,000+ Cashless Hospitals'
  },
  {
    insurer: 'Care Health Insurance',
    segment: 'Health',
    csrPercent: 96.00,
    highlight: 'Popular senior citizen & Day-1 PED reduction riders',
    networkOrTurnaround: '11,400+ Cashless Hospitals'
  },
  {
    insurer: 'Bajaj Allianz General Insurance',
    segment: 'Health',
    csrPercent: 95.60,
    highlight: 'Strong Cashless Everywhere adoption & EV motor suite',
    networkOrTurnaround: '14,000+ Cashless Hospitals'
  }
];

export const BUYER_GUIDES: BuyerGuide[] = [
  {
    id: 'gst-and-irdai-2026',
    category: 'Health',
    readTime: '4 min read',
    updatedLabel: 'Updated 2026',
    title: '0% GST & Cashless Everywhere: How IRDAI 2026 Rules Save Families Money',
    excerpt: 'Individual retail health and term policies now enjoy 0% GST alongside mandatory 1-hour cashless pre-authorization and 3-hour discharge approvals.',
    image: '/src/assets/images/plan_health_floater_1795849105729.jpg',
    imageAlt: 'Hospital consultation representing 2026 IRDAI Cashless Everywhere reforms',
    sections: [
      {
        heading: '1. Immediate 18% Relief on Retail Premiums',
        paragraphs: [
          'Previously, Indian families paid 18% GST on individual health and term life insurance premiums — adding ₹5,400 extra on a ₹30,000 family health policy. With the retail 0% GST exemption, every rupee now goes directly toward risk coverage rather than tax (group corporate policies continue to attract standard 18% GST).'
        ]
      },
      {
        heading: '2. IRDAI Cashless Everywhere & Strict 1-Hr / 3-Hr SLAs',
        paragraphs: [
          'Under IRDAI’s Master Circular and the General Insurance Council’s Cashless Everywhere framework, policyholders can avail cashless treatment even at non-network hospitals across India:'
        ],
        bullets: [
          'Planned admission: Intimate your insurer at least 48 hours prior to admission.',
          'Emergency admission: Intimate within 48 hours of hospitalisation.',
          '1-Hour Pre-Authorization & 3-Hour Final Discharge: Any insurer delay beyond 3 hours for discharge authorization must be borne by the insurer from shareholder funds — never deducted from your Sum Insured.'
        ]
      },
      {
        heading: '3. Consumer Rights: 3-Year PED, 5-Year Moratorium & No 65+ Age Cap',
        paragraphs: [
          'IRDAI capped the maximum Pre-Existing Disease (PED) waiting period at 36 months (down from 48 months), reduced the non-contestability moratorium period to 5 years, and lifted the 65-year upper age ceiling so senior citizens can purchase fresh retail health policies at any age.'
        ]
      }
    ],
    takeaway: 'When renewing in 2026, review your Customer Information Sheet (CIS) to ensure your insurer reflects 0% GST billing, zero room-rent caps, and the 36-month PED ceiling.'
  },
  {
    id: 'zero-cost-term-math',
    category: 'Term Life',
    readTime: '5 min read',
    updatedLabel: 'Updated 2026',
    title: 'Zero-Cost Term Plans vs Return of Premium: The Exact 2026 Math',
    excerpt: 'Why paying 70% extra for traditional TROP rarely makes sense when pure term policies now include a built-in Special Exit Value at age 60.',
    image: '/src/assets/images/plan_term_life_1795849101362.jpg',
    imageAlt: 'Couple comparing financial protection charts at dining table',
    sections: [
      {
        heading: 'How Special Exit Value Works',
        paragraphs: [
          'A Zero-Cost Term Plan charges nearly the same low base premium as a regular pure term plan (and benefits from 0% retail GST). If you select a policy term extending up to age 80 or 85, the insurer opens a Special Exit window at a designated milestone (typically age 55–65).',
          'If your children are financially independent and loans are cleared by age 60, you can voluntarily exit during that window and receive 100% of total base premiums paid back.'
        ]
      },
      {
        heading: 'Why It Beats Return of Premium (TROP)',
        paragraphs: [
          'A traditional ₹1 Crore TROP plan for a 30-year-old costs roughly ₹18,000–₹21,000 per year, whereas a Zero-Cost Term Plan costs roughly ₹8,500–₹10,500 per year. Investing the annual ₹10,000 difference in an index fund or PPF over 30 years generates dramatically higher wealth than waiting for a zero-interest premium refund at maturity.'
        ],
        bullets: [
          'Always check both Claim Settlement Ratio (CSR > 99%) and Amount Settlement Ratio (ASR).',
          'Endorse the policy under the Married Women’s Property (MWP) Act if you carry business or loan liabilities.',
          'Consider Bima Sugam e-Insurance Account (e-IA) linkage so nominees can locate policies digitally without paper certificates.'
        ]
      }
    ],
    takeaway: 'Buy a pure Zero-Cost Term Plan up to age 70–80, verify the exact Special Exit window in the brochure, and invest your savings separately.'
  },
  {
    id: 'ev-battery-protect-2026',
    category: 'Motor & EV',
    readTime: '4 min read',
    updatedLabel: 'Updated 2026',
    title: 'EV Battery Protect: Why Standard Car Insurance Fails Electric Vehicles',
    excerpt: 'Lithium-ion battery packs represent up to 45% of an EV’s price. Learn which waterlogging, power-surge, and flatbed towing clauses are mandatory.',
    image: '/src/assets/images/plan_ev_motor_1795849103178.jpg',
    imageAlt: 'Electric vehicle connected to home wall charger in modern residence',
    sections: [
      {
        heading: 'The ₹4 Lakh to ₹9 Lakh Component Standard Policies Miss',
        paragraphs: [
          'Electric SUVs and scooters across Indian metros face unique risks during monsoon waterlogging and grid voltage fluctuations. Standard comprehensive motor policies only cover physical accident impact to the battery casing — they routinely exclude consequential short-circuiting, thermal runaway, or water ingression.'
        ]
      },
      {
        heading: '4 Mandatory EV Add-Ons for 2026 Buyers',
        paragraphs: [
          'Before renewing or buying an EV policy, confirm these four riders are explicitly listed on your schedule:'
        ],
        bullets: [
          'EV Battery & BMS Protect: Covers water ingression, short-circuits, and power surges during charging.',
          'Home Wall-Charger & Cable Cover: Protects private residential charging hardware against electrical failure or theft.',
          'Zero Depreciation + Return to Invoice (RTI): Eliminates depreciation cuts on expensive sensors, ADAS radars, and LED headlamps.',
          'EV Flatbed Roadside Assistance: Guarantees flatbed towing (rope towing can permanently damage regenerative electric drive motors).'
        ]
      }
    ],
    takeaway: 'For the first 5 years of EV ownership, bundle EV Battery Protect + Zero-Dep + RTI. The rider costs a tiny fraction of a single out-of-pocket battery module replacement.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    initials: 'RK',
    name: 'Rohan Kulkarni',
    role: 'Principal Product Manager, Bengaluru',
    city: 'Bengaluru',
    policy: '₹25L Family Health Floater',
    outcome: '₹4.6L Cashless Approved in 52 Mins',
    quote: 'When my father needed an urgent cardiac procedure at a non-network hospital near Indiranagar, the claim desk initiated Cashless Everywhere intimation and secured pre-authorization within an hour without us scrambling for deposits.'
  },
  {
    id: 't2',
    initials: 'AD',
    name: 'Ananya Deshmukh',
    role: 'Chartered Accountant, Mumbai',
    city: 'Mumbai',
    policy: '₹2 Cr Zero-Cost Term Life',
    outcome: 'Saved ₹12,400/yr with 0% GST + Special Exit',
    quote: 'Instead of pushing an expensive endowment plan, the comparison breakdown showed how 0% GST Zero-Cost Term with an MWP Act endorsement gave my family double the protection at almost half the annual premium.'
  },
  {
    id: 't3',
    initials: 'VS',
    name: 'Vikramjit Singh',
    role: 'Architect & EV Owner, Gurugram',
    city: 'Delhi NCR',
    policy: 'EV Comprehensive + Battery Protect',
    outcome: '₹1.85L Onboard Charger Claim Settled',
    quote: 'After heavy monsoon waterlogging damaged my electric SUV’s onboard charging module, the EV Battery & Charger Protect add-on covered the entire replacement with zero depreciation deductions.'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Do individual health and term life insurance policies really attract 0% GST in India?',
    answer: 'Yes. Under India’s retail insurance GST reform, eligible individual retail health insurance and individual life/term insurance premiums have been exempted to 0% GST (reduced from the earlier 18% slab). Note that employer-sponsored group insurance policies continue to attract standard 18% GST.'
  },
  {
    id: 'f2',
    question: 'How does IRDAI’s Cashless Everywhere and 1-hour / 3-hour claim turnaround work?',
    answer: 'Under IRDAI’s Master Circular, policyholders can request cashless hospitalisation at nearly any registered hospital in India — even outside the insurer’s empanelled network — by intimating 48 hours before planned admission or within 48 hours for emergencies. Insurers are mandated to decide cashless pre-authorization within 1 hour and final discharge approval within 3 hours; any additional hospital holding charges caused by insurer delay must be paid from the insurer’s own funds.'
  },
  {
    id: 'f3',
    question: 'What are the updated IRDAI rules on PED waiting periods, moratorium, and senior citizens?',
    answer: 'IRDAI capped the maximum Pre-Existing Disease (PED) waiting period at 3 years (36 months, down from 4 years), shortened the moratorium period to 5 consecutive years (after which claims cannot be contested for non-disclosure except proven fraud), and removed the 65-year upper entry age limit so senior citizens can buy fresh health plans at any age.'
  },
  {
    id: 'f4',
    question: 'What is Bima Sugam and how does it benefit policyholders?',
    answer: 'Bima Sugam is IRDAI’s not-for-profit Digital Public Infrastructure ("UPI for Insurance") rolling out in phases across India. Linked with your electronic Insurance Account (e-IA), it allows paperless policy storage, seamless renewals, portability, and single-window claim tracking so families never lose track of policies.'
  },
  {
    id: 'f5',
    question: 'How much income tax can I save under Section 80C and Section 80D?',
    answer: 'Under the Old Tax Regime, Term Life and eligible savings premiums qualify for deductions up to ₹1.5 Lakh under Section 80C, while death payouts remain tax-free under Section 10(10D). Under Section 80D, Health Insurance premiums qualify for up to ₹25,000 for self, spouse & children plus ₹50,000 for senior citizen parents (total up to ₹75,000, or ₹1,00,000 if both proposer and parents are 60+).'
  },
  {
    id: 'f6',
    question: 'How do I evaluate Claim Settlement Ratio (CSR) before choosing an insurer?',
    answer: 'For Term Life, prioritize insurers with a consistent 3-year CSR above 99% (such as HDFC Life at ~99.72%, Bandhan Life at ~99.6%, or Tata AIA at ~99.5%) alongside a high Amount Settlement Ratio. For Health Insurance, look for CSR above 95% (such as Go Digit, HDFC ERGO, Care Health, or Bajaj Allianz), low complaint volume per 10,000 claims, and zero room-rent sub-limits.'
  }
];
