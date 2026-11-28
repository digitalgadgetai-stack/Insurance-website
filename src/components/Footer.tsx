import { ExternalLink, Code2 } from 'lucide-react';
import type { PlanCategory } from '../data/insuranceData';

interface FooterProps {
  onJumpToCategory: (cat: PlanCategory) => void;
  onOpenModal: (modal: 'privacy' | 'terms' | 'ads' | 'grievance' | 'helpline' | 'export') => void;
}

export default function Footer({ onJumpToCategory, onOpenModal }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-14 pb-20 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
          {/* Brand Summary */}
          <div className="space-y-4">
            <a href="#top" className="font-display font-extrabold text-xl text-white inline-block">
              Suraksha<span className="text-sky-400">Prime</span>
            </a>
            <p className="text-xs leading-relaxed text-slate-400">
              Independent Indian insurance research and comparison platform covering 2026 0% GST retail Term Life, IRDAI Cashless Everywhere Health Floaters, EV Motor Cover, and Guaranteed Return plans.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal('helpline')}
                className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                24/7 Claim Desk · 1800-2026-PRIME
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('export')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download HTML Code</span>
              </button>
            </div>
          </div>

          {/* Site Navigation */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#top" className="hover:text-white transition-colors">Home &amp; Live Quote</a></li>
              <li><a href="#plans" className="hover:text-white transition-colors">Trending 2026 Plans</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Premium &amp; 0% GST Calculator</a></li>
              <li><a href="#compare" className="hover:text-white transition-colors">Comparison &amp; IRDAI CSR</a></li>
              <li><a href="#guides" className="hover:text-white transition-colors">2026 Buyer’s Guides</a></li>
              <li><a href="#claims" className="hover:text-white transition-colors">Claim Concierge &amp; Proof</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
            </ul>
          </div>

          {/* Insurance Categories */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">2026 Categories</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button type="button" onClick={() => onJumpToCategory('Term Life')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Zero-Cost Term Life (0% GST)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToCategory('Health')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Cashless Everywhere Family Floater
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToCategory('Health')} className="hover:text-white transition-colors text-left cursor-pointer">
                  ₹1 Cr Super Top-Up Health Shield
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToCategory('Motor & EV')} className="hover:text-white transition-colors text-left cursor-pointer">
                  EV Battery &amp; Zero-Dep Motor
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToCategory('Savings')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Guaranteed Return &amp; Annuity
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToCategory('Health')} className="hover:text-white transition-colors text-left cursor-pointer">
                  Critical Illness &amp; Cancer Guard
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Regulatory */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Legal &amp; Regulatory</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button type="button" onClick={() => onOpenModal('privacy')} className="hover:text-white transition-colors cursor-pointer">
                  Privacy Policy (DPDP Compliant)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('terms')} className="hover:text-white transition-colors cursor-pointer">
                  Terms of Service
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('ads')} className="hover:text-white transition-colors cursor-pointer">
                  AdSense &amp; Advertisement Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('grievance')} className="hover:text-white transition-colors cursor-pointer">
                  IRDAI Grievance Redressal
                </button>
              </li>
              <li className="pt-2 border-t border-slate-800">
                <a
                  href="https://irdai.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-medium"
                >
                  <span>IRDAI Official Website</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://bimabharosa.irdai.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  <span>Bima Bharosa Grievance Portal</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Standard Indian Insurance Disclaimer */}
        <div className="pt-7 space-y-3 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-200">Disclaimer:</strong> Insurance is the subject matter of solicitation. SurakshaPrime is an independent digital insurance comparison and educational platform. Indicative 2026 premiums (in INR ₹), 0% GST exemptions on eligible individual retail health and life policies, IRDAI Claim Settlement Ratios, and Section 80C / 80D / 10(10D) tax estimates are provided for general informational comparison and are subject to changes in statutory tax laws and insurer policy wordings. Always review the official Policy Brochure and Customer Information Sheet (CIS) before purchase.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-3 border-t border-slate-900 text-slate-500">
            <p>© 2026 SurakshaPrime InsurTech Services. All rights reserved.</p>
            <p>India Insurance Edition · Desktop &amp; Android Responsive · AdSense Ready</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
