import { useEffect, useRef, useState } from 'react';

interface AdSlotProps {
  variant:
    | 'top-hero-bar'
    | 'native-banner'
    | 'banner-468'
    | 'rect-300'
    | 'leaderboard-728'
    | 'skyscraper-600'
    | 'skyscraper-300';
  onOpenAdSpecs: () => void;
}

interface BannerConfig {
  key: string;
  width: number;
  height: number;
  src: string;
  title: string;
}

export const AD_UNITS: Record<
  'mobile320x50' | 'leaderboard728x90' | 'banner468x60' | 'rect300x250' | 'sky160x600' | 'sky160x300',
  BannerConfig
> = {
  mobile320x50: {
    key: '26ffce7194597d4c8f8e38fdb660b69b',
    width: 320,
    height: 50,
    src: 'https://bauval.org/22/26ffce7194597d4c8f8e38fdb660b69b',
    title: 'Banner 320x50'
  },
  leaderboard728x90: {
    key: '0ec0bda9d2e9a12e1082fcc181388114',
    width: 728,
    height: 90,
    src: 'https://bauval.org/22/0ec0bda9d2e9a12e1082fcc181388114',
    title: 'Banner 728x90'
  },
  banner468x60: {
    key: '5585932eaf73d9f61e70961d3ce546a1',
    width: 468,
    height: 60,
    src: 'https://bauval.org/22/5585932eaf73d9f61e70961d3ce546a1',
    title: 'Banner 468x60'
  },
  rect300x250: {
    key: 'b20d3483f794a22abfcc8f1bb14de6c8',
    width: 300,
    height: 250,
    src: 'https://bauval.org/22/b20d3483f794a22abfcc8f1bb14de6c8',
    title: 'Banner 300x250'
  },
  sky160x600: {
    key: 'fa81d15f7691a6303f7e7581ac293fbd',
    width: 160,
    height: 600,
    src: 'https://bauval.org/22/fa81d15f7691a6303f7e7581ac293fbd',
    title: 'Banner 160x600'
  },
  sky160x300: {
    key: 'cb24b49de4cb0f7aab13e33c4121e02e',
    width: 160,
    height: 300,
    src: 'https://bauval.org/22/cb24b49de4cb0f7aab13e33c4121e02e',
    title: 'Banner 160x300'
  }
};

/**
 * Global sequential queue for Adsterra `atOptions` banners.
 * Injects each script directly into the REAL document DOM (preserving real domain origin
 * like insurance-your-life.netlify.app instead of null about:srcdoc) while running one-by-one
 * so window.atOptions never collides across concurrent banner units.
 */
let adLoadQueue: Promise<void> = Promise.resolve();

function enqueueRealDomBanner(slotEl: HTMLElement, config: BannerConfig): Promise<void> {
  const nextTask = adLoadQueue.then(
    () =>
      new Promise<void>((resolve) => {
        if (!slotEl.isConnected) {
          resolve();
          return;
        }

        slotEl.innerHTML = '';

        (window as unknown as Record<string, unknown>).atOptions = {
          key: config.key,
          format: 'iframe',
          height: config.height,
          width: config.width,
          params: {}
        };

        const script = document.createElement('script');
        script.setAttribute('data-cfasync', 'false');
        script.src = config.src;

        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          resolve();
        };

        script.onload = () => window.setTimeout(done, 150);
        script.onerror = done;
        window.setTimeout(done, 3000);

        slotEl.appendChild(script);
      })
  );

  adLoadQueue = nextTask.catch(() => undefined);
  return nextTask;
}

/**
 * Renders an Adsterra banner directly in the live document DOM and auto-scales
 * wide units (728x90 / 468x60) proportionally on narrow Android screens so every
 * ad stays visible right in front of the user without causing horizontal overflow.
 */
function RealDomAdBanner({ config }: { config: BannerConfig }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const updateScale = () => {
      const availableWidth = outer.clientWidth;
      if (availableWidth > 0 && availableWidth < config.width) {
        setScale(availableWidth / config.width);
      } else {
        setScale(1);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(outer);
    return () => ro.disconnect();
  }, [config.width]);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;
    enqueueRealDomBanner(slot, config);
  }, [config]);

  return (
    <div
      ref={outerRef}
      className="w-full flex justify-center overflow-hidden"
      style={{ height: `${Math.ceil(config.height * scale)}px` }}
    >
      <div
        ref={slotRef}
        style={{
          width: `${config.width}px`,
          height: `${config.height}px`,
          transform: scale < 1 ? `scale(${scale})` : undefined,
          transformOrigin: 'top center'
        }}
        className="shrink-0 flex items-center justify-center overflow-hidden"
      />
    </div>
  );
}

/**
 * Adsterra Native Banner (ID: 32529872)
 * Mounts container-776b36b9eec0c842694d5fb28804db4a directly in real DOM.
 */
function NativeBannerUnit() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = document.querySelector(
      'script[src="https://bauval.org/21/776b36b9eec0c842694d5fb28804db4a"]'
    );
    if (existing) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bauval.org/21/776b36b9eec0c842694d5fb28804db4a';
    hostRef.current?.appendChild(script);
  }, []);

  return (
    <div ref={hostRef} className="w-full min-h-[110px] flex items-center justify-center">
      <div id="container-776b36b9eec0c842694d5fb28804db4a" className="w-full" />
    </div>
  );
}

export default function AdSlot({ variant, onOpenAdSpecs }: AdSlotProps) {
  // 1. ABOVE-THE-FOLD TOP STRIP (Immediately under Navbar: 320x50 right in front of user!)
  if (variant === 'top-hero-bar') {
    return (
      <section
        aria-label="Advertisement"
        className="bg-slate-950 border-b border-slate-800 py-2.5"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex flex-col items-center">
          <div className="w-full max-w-[320px] flex items-center justify-between mb-1 text-[10px] text-slate-400">
            <span>Sponsored</span>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="hover:text-sky-400 underline-offset-2 hover:underline cursor-pointer"
            >
              Ad Info
            </button>
          </div>
          <div className="w-full max-w-[320px] min-h-[50px] rounded bg-slate-900/60 overflow-hidden flex items-center justify-center">
            <RealDomAdBanner config={AD_UNITS.mobile320x50} />
          </div>
        </div>
      </section>
    );
  }

  // 2. HIGH-VISIBILITY NATIVE BANNER (Immediately below Hero, before Plans)
  if (variant === 'native-banner') {
    return (
      <section aria-label="Advertisement" className="bg-slate-50 py-5 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-1.5 text-[11px] text-slate-500">
            <span>Advertisement · Featured Recommendations</span>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="hover:text-blue-700 underline-offset-2 hover:underline cursor-pointer"
            >
              Ad Specs &amp; HTML
            </button>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
            <NativeBannerUnit />
          </div>
        </div>
      </section>
    );
  }

  // 3. MID-PAGE BANNER 468x60 (Between Trending Plans & Calculator — visible on ALL screens!)
  if (variant === 'banner-468') {
    return (
      <section aria-label="Advertisement" className="bg-slate-50 py-5 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center">
          <div className="w-full max-w-[468px] flex items-center justify-between mb-1.5 text-[11px] text-slate-500">
            <span>Advertisement</span>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="hover:text-blue-700 underline-offset-2 hover:underline cursor-pointer"
            >
              Ad Info
            </button>
          </div>
          <div className="w-full max-w-[468px] rounded-lg border border-slate-200 bg-white p-1.5">
            <RealDomAdBanner config={AD_UNITS.banner468x60} />
          </div>
        </div>
      </section>
    );
  }

  // 4. LEADERBOARD 728x90 (Directly after Calculator, above Comparison — auto-scales on mobile!)
  if (variant === 'leaderboard-728') {
    return (
      <section aria-label="Advertisement" className="bg-slate-50 py-5 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex flex-col items-center">
          <div className="w-full max-w-[728px] flex items-center justify-between mb-1.5 text-[11px] text-slate-500">
            <span>Advertisement</span>
            <button
              type="button"
              onClick={onOpenAdSpecs}
              className="hover:text-blue-700 underline-offset-2 hover:underline cursor-pointer"
            >
              Ad Info
            </button>
          </div>
          <div className="w-full max-w-[728px] rounded-lg border border-slate-200 bg-white p-1.5">
            <RealDomAdBanner config={AD_UNITS.leaderboard728x90} />
          </div>
        </div>
      </section>
    );
  }

  // 5. MEDIUM RECTANGLE 300x250 (Inside 2026 Buyer's Guides Grid — crisp on Mobile & Desktop!)
  if (variant === 'rect-300') {
    return (
      <aside
        aria-label="Sponsored Advertisement"
        className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col items-center justify-between min-h-[310px]"
      >
        <div className="w-full flex items-center justify-between text-[11px] text-slate-500 mb-2">
          <span>Advertisement</span>
          <button
            type="button"
            onClick={onOpenAdSpecs}
            className="hover:text-blue-700 underline-offset-2 hover:underline cursor-pointer"
          >
            Sponsored
          </button>
        </div>

        <div className="w-full max-w-[300px] min-h-[250px] flex items-center justify-center overflow-hidden rounded-lg bg-slate-50">
          <RealDomAdBanner config={AD_UNITS.rect300x250} />
        </div>

        <p className="text-[11px] text-slate-400 mt-2.5 text-center">Partner Display</p>
      </aside>
    );
  }

  // 6. WIDE SKYSCRAPER 160x600 (Sticky Left Rail on Desktop & Visible Card on Mobile!)
  if (variant === 'skyscraper-600') {
    return (
      <aside
        aria-label="Advertisement"
        className="flex flex-col items-center shrink-0 w-[168px]"
      >
        <div className="xl:sticky xl:top-20 flex flex-col items-center w-full">
          <span className="text-[10px] text-slate-500 mb-1.5">Advertisement</span>
          <div className="w-[160px] min-h-[600px] rounded-lg border border-slate-200 bg-white overflow-hidden flex items-center justify-center">
            <RealDomAdBanner config={AD_UNITS.sky160x600} />
          </div>
        </div>
      </aside>
    );
  }

  // 7. VERTICAL BANNER 160x300 (Sticky Right Rail on Desktop & Visible Card on Mobile!)
  return (
    <aside
      aria-label="Advertisement"
      className="flex flex-col items-center shrink-0 w-[168px]"
    >
      <div className="xl:sticky xl:top-20 flex flex-col items-center w-full">
        <span className="text-[10px] text-slate-500 mb-1.5">Advertisement</span>
        <div className="w-[160px] min-h-[300px] rounded-lg border border-slate-200 bg-white overflow-hidden flex items-center justify-center">
          <RealDomAdBanner config={AD_UNITS.sky160x300} />
        </div>
      </div>
    </aside>
  );
}
