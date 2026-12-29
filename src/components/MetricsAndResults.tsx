import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { CAMPAIGN_SLIDES, type CampaignSlide, METRICS } from '../data/inphosisData';

gsap.registerPlugin(ScrollTrigger);

const DashboardReportVisual: React.FC<{
  slide: CampaignSlide;
  compact?: boolean;
}> = ({ slide, compact = true }) => {
  const maxVal = Math.max(...slide.sparkline);
  const points = slide.sparkline
    .map((v, i) => {
      const x = (i / (slide.sparkline.length - 1)) * 100;
      const y = 90 - (v / maxVal) * 74;
      return `${x},${y}`;
    })
    .join(' ');
  const areaPoints = `0,100 ${points} 100,100`;
  const isMeta = slide.platform === 'meta';
  const stroke = isMeta ? '#2563EB' : '#16A34A';
  const fillId = `grad-${slide.id}-${compact ? 'sm' : 'lg'}`;

  return (
    <div className="w-full overflow-hidden rounded-xl border border-[#1a1512]/10 bg-white text-[#141110]">
      {/* Report chrome header */}
      <div className="flex items-center justify-between border-b border-[#1a1512]/8 bg-[#f9f8f6] px-4 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold tracking-[0.02em] text-[#141110]">
            {slide.tableTitle}
          </p>
          <p className="text-[10px] text-[#6b5e55]">{slide.period}</p>
        </div>
        <span className="shrink-0 text-[10px] font-semibold tracking-[0.08em] text-[#6b5e55] uppercase">
          {isMeta ? 'Web & Storefront' : 'Apps & SaaS'}
        </span>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-px bg-[#1a1512]/8 sm:grid-cols-4">
        {slide.highlights.map((h) => (
          <div key={h.label} className="bg-white px-3 py-2.5">
            <p className="text-[10px] font-medium text-[#75685f]">{h.label}</p>
            <p className="mt-0.5 text-sm font-bold text-[#141110] tabular-nums">
              {h.value}
            </p>
            <p
              className={`text-[10px] font-semibold ${
                isMeta ? 'text-[#1d4ed8]' : 'text-[#15803d]'
              }`}
            >
              {h.delta}
            </p>
          </div>
        ))}
      </div>

      {/* Trend chart */}
      <div className="border-t border-[#1a1512]/8 px-4 pt-3 pb-2">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#5a4f47]">
            {slide.chartLabel}
          </span>
          <span className="text-[10px] text-[#8a7c72] tabular-nums">
            Target: {maxVal}%
          </span>
        </div>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={compact ? 'h-16 w-full' : 'h-32 w-full'}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
              <stop offset="100%" stopColor={stroke} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[25, 50, 75].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="#e7e1db"
              strokeWidth="0.6"
              strokeDasharray="2 2"
            />
          ))}
          <polygon points={areaPoints} fill={`url(#${fillId})`} />
          <polyline
            fill="none"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>
      </div>

      {/* Clean Campaign Table */}
      <div className="overflow-x-auto border-t border-[#1a1512]/8">
        <table className="w-full min-w-[360px] text-left text-[10.5px]">
          <thead className="bg-[#f8f6f3] text-[#6b5e55]">
            <tr>
              <th className="px-3 py-1.5 font-semibold">Module</th>
              <th className="px-2 py-1.5 text-right font-semibold">Sprint</th>
              <th className="px-2 py-1.5 text-right font-semibold">Layer</th>
              <th className="px-2 py-1.5 text-right font-semibold">Spec</th>
              <th className="px-3 py-1.5 text-right font-semibold">Platform</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1a1512]/6">
            {slide.rows.map((row) => (
              <tr key={row.name} className="hover:bg-[#faf7f2]">
                <td className="px-3 py-1.5 font-medium text-[#1b1613]">
                  {row.name}
                </td>
                <td className="px-2 py-1.5 text-right text-[#52473f] tabular-nums">
                  {row.spend}
                </td>
                <td className="px-2 py-1.5 text-right text-[#52473f] tabular-nums">
                  {row.purchases}
                </td>
                <td className="px-2 py-1.5 text-right font-medium text-[#141110] tabular-nums">
                  {row.value}
                </td>
                <td
                  className={`px-3 py-1.5 text-right font-bold tabular-nums ${
                    isMeta ? 'text-[#1d4ed8]' : 'text-[#15803d]'
                  }`}
                >
                  {row.roas}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const MetricsAndResults: React.FC = () => {
  const metricsRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [platform, setPlatform] = useState<'meta' | 'google'>('meta');
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxSlide, setLightboxSlide] = useState<CampaignSlide | null>(null);

  const platformSlides = CAMPAIGN_SLIDES.filter((s) => s.platform === platform);
  const currentSlide = platformSlides[slideIndex] ?? platformSlides[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger reveal metrics & animate numbers up
      gsap.fromTo(
        '.metric-row-item',
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: metricsRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      document.querySelectorAll<HTMLElement>('.metric-counter').forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
        });
      });

      // Results section soft entrance
      gsap.fromTo(
        '.results-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: resultsRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSlide(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handlePlatformChange = (next: 'meta' | 'google') => {
    setPlatform(next);
    setSlideIndex(0);
  };

  const handleStep = (dir: -1 | 1) => {
    setSlideIndex(
      (prev) => (prev + dir + platformSlides.length) % platformSlides.length
    );
  };

  return (
    <>
      {/* SECTION 01 — Impact Metrics Strip (Noir + Fiery Bottom-Right Glow) */}
      <section
        id="metrics"
        ref={metricsRef}
        className="relative overflow-hidden bg-[#080707] px-6 py-24 text-[#FBF7F2] sm:px-10 sm:py-32"
      >
        {/* Ambient radial burnt-orange glow rising from bottom-right matching frame 00:06 */}
        <div
          aria-hidden="true"
          className="animate-bloom-breathe bloom-dark-orange pointer-events-none absolute right-[-6%] bottom-[-22%] h-[680px] w-[680px] rounded-full blur-[120px]"
          style={{ left: '78%', top: '76%' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[12%] h-[280px] w-[520px] rounded-full opacity-35 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(235, 86, 18, 0.55), transparent 72%)',
          }}
        />

        <div className="relative mx-auto max-w-[1040px]">
          <div className="divide-y divide-white/12">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="metric-row-item grid gap-4 py-12 first:pt-4 last:pb-4 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div className="lg:col-span-5">
                  <p className="font-display-condensed glow-number-metric text-[clamp(3.6rem,7vw,5.4rem)] leading-[0.95] font-bold tabular-nums">
                    {m.prefix ?? ''}
                    <span className="metric-counter" data-target={m.value}>
                      {m.value}
                    </span>
                    {m.suffix}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <h2 className="text-2xl font-bold tracking-tight text-[#FBF7F2] sm:text-[26px]">
                    {m.label}
                  </h2>
                  <p className="mt-2.5 max-w-[46ch] text-[15px] leading-[1.6] text-[#FBF7F2]/68">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02 — Campaign Results Showcase (Warm Off-White + Diffused Peach Halo) */}
      <section
        id="results"
        ref={resultsRef}
        data-surface="light"
        className="relative overflow-hidden bg-[#FAF7F2] px-6 py-24 text-[#141110] sm:px-10 sm:py-32"
      >
        {/* Signature soft peach radial glow centered behind dashboard & toggle */}
        <div
          aria-hidden="true"
          className="animate-bloom-breathe bloom-light-peach pointer-events-none absolute top-[54%] left-1/2 h-[760px] w-[760px] rounded-full blur-[90px]"
        />

        <div className="relative mx-auto max-w-[920px] text-center">
          <p className="results-reveal text-[11px] font-semibold tracking-[0.22em] text-[#9b4417] uppercase">
            02 / PROJECT PORTFOLIO
          </p>

          <h2 className="results-reveal font-display-condensed mt-3 text-[clamp(2.8rem,6.5vw,4.6rem)] leading-[0.95] font-bold text-[#141110]">
            Software{' '}
            <span className="relative inline-block">
              <span className="font-script-accent glow-text-ember pr-1 text-[1.12em] font-bold text-[#C8430A]">
                projects.
              </span>
              <svg
                viewBox="0 0 180 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M4 9C52 3 122 2 176 8"
                  stroke="#D95314"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Interactive sliding segmented control */}
          <div className="results-reveal mt-8 inline-flex rounded-full border border-[#e7d4c3] bg-white/85 p-1.5 shadow-[0_8px_28px_rgba(220,88,22,0.12)] backdrop-blur-md">
            <button
              type="button"
              onClick={() => handlePlatformChange('meta')}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                platform === 'meta'
                  ? 'bg-[#141110] text-[#FBF7F2] shadow-[0_8px_20px_rgba(20,17,16,0.28)]'
                  : 'text-[#5b4d43] hover:text-[#141110]'
              }`}
            >
              Web &amp; E-commerce
            </button>
            <button
              type="button"
              onClick={() => handlePlatformChange('google')}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                platform === 'google'
                  ? 'bg-[#141110] text-[#FBF7F2] shadow-[0_8px_20px_rgba(20,17,16,0.28)]'
                  : 'text-[#5b4d43] hover:text-[#141110]'
              }`}
            >
              Apps &amp; SaaS
            </button>
          </div>

          {/* Elevated showcase card */}
          <div className="results-reveal glow-card-light relative mx-auto mt-10 max-w-[680px] rounded-[28px] bg-white/95 p-4 backdrop-blur-sm sm:p-6">
            <div className="relative">
              <div
                key={currentSlide.id}
                className="transition-all duration-500 ease-out"
              >
                <DashboardReportVisual slide={currentSlide} />
              </div>

              <button
                type="button"
                onClick={() => setLightboxSlide(currentSlide)}
                className="absolute right-3 bottom-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#141110] text-[#FBF7F2] shadow-[0_8px_22px_rgba(0,0,0,0.25)] transition-all duration-300 hover:scale-105 hover:bg-[#E64A0F]"
                aria-label="Expand project blueprint"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            <div key={`metric-${currentSlide.id}`} className="pt-8 pb-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7a6d64] uppercase">
                {currentSlide.eyebrow}
              </p>
              <p className="font-display-condensed mt-2 text-[clamp(3.6rem,7vw,4.8rem)] leading-none font-bold text-[#141110] tabular-nums">
                {currentSlide.metric}
              </p>
              <p className="font-script-accent mt-1 text-2xl font-semibold text-[#C8430A]">
                {currentSlide.metricLabel}
              </p>
              <p className="mx-auto mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-[#4c423b]">
                {currentSlide.summary}
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="mt-4 flex items-center justify-center gap-6 border-t border-[#141110]/8 pt-5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#141110]/12 bg-white text-[#141110] shadow-sm transition-all duration-300 hover:border-[#E64A0F]/45 hover:bg-[#FFF5EC] hover:text-[#E64A0F]"
                aria-label="Previous campaign slide"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="text-center">
                <p className="text-xs font-medium text-[#5c5149]">
                  {currentSlide.caption}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#141110] tabular-nums">
                  {slideIndex + 1} / {platformSlides.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleStep(1)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#141110]/12 bg-white text-[#141110] shadow-sm transition-all duration-300 hover:border-[#E64A0F]/45 hover:bg-[#FFF5EC] hover:text-[#E64A0F]"
                aria-label="Next campaign slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Report Lightbox Modal */}
      {lightboxSlide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#080707]/85 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Campaign Report Expanded View"
          onClick={() => setLightboxSlide(null)}
        >
          <div
            className="relative w-full max-w-[780px] rounded-[24px] bg-[#FAF7F2] p-5 text-[#141110] shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C8430A] uppercase">
                  {lightboxSlide.eyebrow} · {lightboxSlide.period}
                </p>
                <h3 className="font-display-condensed text-3xl font-bold text-[#141110]">
                  {lightboxSlide.metric} {lightboxSlide.metricLabel}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxSlide(null)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#141110] text-[#FBF7F2] transition-colors hover:bg-[#E64A0F]"
                aria-label="Close report"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <DashboardReportVisual slide={lightboxSlide} compact={false} />
            <p className="mt-4 text-sm text-[#4c423b]">{lightboxSlide.summary}</p>
          </div>
        </div>
      )}
    </>
  );
};
