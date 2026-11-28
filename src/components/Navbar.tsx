import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronRight } from 'lucide-react';
import type { PlanCategory } from '../data/insuranceData';

interface NavbarProps {
  onOpenQuote: (opts: { category: PlanCategory; planName: string; meta?: string }) => void;
  onOpenModal: (modal: 'helpline' | 'export') => void;
}

const NAV_LINKS = [
  { href: '#plans', label: 'Plans' },
  { href: '#calculator', label: 'Calculator' },
  { href: '#compare', label: 'Compare' },
  { href: '#guides', label: 'Guides' },
  { href: '#claims', label: 'Claims' }
];

export default function Navbar({ onOpenQuote, onOpenModal }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow duration-200 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="#top"
            className="font-display font-extrabold text-xl tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 rounded"
          >
            Suraksha<span className="text-blue-700">Prime</span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenQuote({
                  category: 'Term Life',
                  planName: '2026 Smart Protection Comparison',
                  meta: '0% GST Retail Rates · Compare top IRDAI insurers'
                })
              }
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Android Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-slate-950/55 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <aside
            className="w-[82%] max-w-xs h-full bg-white shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="h-14 px-5 flex items-center justify-between border-b border-slate-200">
                <span className="font-display font-extrabold text-lg text-slate-900">
                  Suraksha<span className="text-blue-700">Prime</span>
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="p-4 space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 transition-colors min-h-[44px]"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href="#faq"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 transition-colors min-h-[44px]"
                >
                  <span>FAQs</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>
              </nav>

              <div className="px-4 pt-3 border-t border-slate-100 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenModal('helpline');
                  }}
                  className="w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors min-h-[44px] cursor-pointer"
                >
                  24/7 Claim Helpline (1800-2026-PRIME)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenModal('export');
                  }}
                  className="w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors min-h-[44px] cursor-pointer"
                >
                  Download Standalone HTML Code
                </button>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenQuote({
                    category: 'Health',
                    planName: 'Instant 2026 Comparison',
                    meta: '0% GST Retail Health & Term Rates'
                  });
                }}
                className="w-full py-3 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors min-h-[44px] cursor-pointer"
              >
                Compare Live 2026 Plans
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
