import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, X } from 'lucide-react';
import {
  BRAND_PARTNERS,
  type BrandPartner,
  EXPERTISE_ITEMS,
} from '../data/inphosisData';

gsap.registerPlugin(ScrollTrigger);

const BrandCard: React.FC<{ brand: BrandPartner }> = ({ brand }) => {
  return (
    <div className="group flex h-[92px] w-[158px] shrink-0 flex-col items-center justify-center rounded-2xl border border-[#141110]/8 bg-white px-4 shadow-[0_10px_28px_-12px_rgba(20,14,10,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7A2F]/40 hover:shadow-[0_18px_36px_-14px_rgba(230,74,15,0.22)] sm:h-[104px] sm:w-[190px]">
      {brand.style === 'serif' && (
        <span className="font-display-condensed text-2xl font-bold tracking-wide text-[#141110] transition-colors group-hover:text-[#C8430A]">
          {brand.name}
        </span>
      )}
      {brand.style === 'bold' && (
        <span className="text-xl font-extrabold tracking-[0.06em] text-[#141110] uppercase transition-colors group-hover:text-[#C8430A]">
          {brand.name}
        </span>
      )}
      {brand.style === 'crest' && (
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#141110]/70 text-[10px] font-bold tracking-[0.14em] text-[#141110] uppercase transition-colors group-hover:border-[#C8430A] group-hover:text-[#C8430A]">
          {brand.name.slice(0, 4)}
        </span>
      )}
      {brand.style === 'mono' && (
        <span className="font-mono text-lg font-bold tracking-[0.18em] text-[#141110] transition-colors group-hover:text-[#C8430A]">
          {brand.name}
        </span>
      )}
      {brand.style === 'editorial' && (
        <span className="font-script-accent text-3xl font-bold text-[#141110] transition-colors group-hover:text-[#C8430A]">
          {brand.name}
        </span>
      )}
      <span className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-[#7a6d64] uppercase">
        {brand.sub}
      </span>
    </div>
  );
};

export const BrandsAndExpertise: React.FC = () => {
  const brandsRef = useRef<HTMLDivElement>(null);
  const expertiseRef = useRef<HTMLDivElement>(null);
  const [movingView, setMovingView] = useState(true);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (movingView && brandsRef.current) {
        gsap.to('.brand-drift-left', {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: brandsRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
        gsap.to('.brand-drift-right', {
          xPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: brandsRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }

      gsap.fromTo(
        '.expertise-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: expertiseRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [movingView]);

  const row0 = BRAND_PARTNERS.filter((b) => b.row === 0);
  const row1 = BRAND_PARTNERS.filter((b) => b.row === 1);
  const row2 = BRAND_PARTNERS.filter((b) => b.row === 2);
  const row3 = BRAND_PARTNERS.filter((b) => b.row === 3);

  return (
    <>
      {/* SECTION 03 — Brand Partners Orbit / Parallax Drift */}
      <section
        id="brands"
        ref={brandsRef}
        data-surface="light"
        className="relative overflow-hidden bg-[#FAF7F2] px-6 py-24 text-[#141110] sm:px-10 sm:py-32"
      >
        {/* Subtle concentric orbital hairline arcs matching frames 00:09 - 00:11 */}
        <svg
          viewBox="0 0 1200 620"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <ellipse
            cx="600"
            cy="330"
            rx="540"
            ry="230"
            stroke="#DF6A31"
            strokeWidth="1"
            strokeOpacity="0.34"
          />
          <ellipse
            cx="600"
            cy="330"
            rx="390"
            ry="165"
            stroke="#DF6A31"
            strokeWidth="1"
            strokeOpacity="0.28"
          />
          <ellipse
            cx="600"
            cy="330"
            rx="240"
            ry="105"
            stroke="#DF6A31"
            strokeWidth="1"
            strokeOpacity="0.22"
          />
        </svg>

        <div className="relative mx-auto max-w-[1040px]">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#9b4417] uppercase">
                <span className="h-[1.5px] w-6 bg-[#D95314]" aria-hidden="true" />
                <span>03 / SOLUTIONS &amp; SERVICES</span>
              </div>
              <h2 className="font-display-condensed mt-3 text-[clamp(2.5rem,5.4vw,4rem)] leading-[0.98] font-bold text-[#141110]">
                Solutions we{' '}
                <span className="relative inline-block">
                  <span className="font-script-accent glow-text-ember pr-1 text-[1.12em] font-bold text-[#C8430A]">
                    engineer
                  </span>
                  <svg
                    viewBox="0 0 210 14"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1 left-0 w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 9C66 4 140 2 206 9"
                      stroke="#D95314"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setMovingView((v) => !v)}
              className="cursor-pointer rounded-full border border-[#141110]/14 bg-white px-5 py-2.5 text-xs font-semibold text-[#141110] shadow-[0_8px_22px_rgba(20,14,10,0.08)] transition-all duration-300 hover:border-[#D95314]/50 hover:text-[#C8430A]"
            >
              {movingView ? 'Grid view' : 'Moving view'}
            </button>
          </div>

          {movingView ? (
            <div className="mt-14 space-y-5">
              <div className="brand-drift-left flex justify-center gap-4 sm:gap-5">
                {[...row0, ...row0].slice(0, 4).map((b, i) => (
                  <BrandCard key={`${b.id}-${i}`} brand={b} />
                ))}
              </div>
              <div className="brand-drift-right flex justify-center gap-4 sm:gap-5">
                {[...row1, ...row1].slice(0, 4).map((b, i) => (
                  <BrandCard key={`${b.id}-${i}`} brand={b} />
                ))}
              </div>
              <div className="brand-drift-left flex justify-center gap-4 sm:gap-5">
                {[...row2, ...row2].slice(0, 4).map((b, i) => (
                  <BrandCard key={`${b.id}-${i}`} brand={b} />
                ))}
              </div>
              <div className="brand-drift-right flex justify-center gap-4 sm:gap-5">
                {row3.map((b) => (
                  <BrandCard key={b.id} brand={b} />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-14 grid grid-cols-2 place-items-center gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {BRAND_PARTNERS.map((b) => (
                <BrandCard key={b.id} brand={b} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04 — Expertise Accordion ("Decisions behind the spend.") */}
      <section
        id="expertise"
        ref={expertiseRef}
        className="relative overflow-hidden bg-[#0C0A09] px-6 py-24 text-[#FBF7F2] sm:px-10 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="bloom-dark-orange pointer-events-none absolute top-[20%] right-[-14%] h-[540px] w-[540px] rounded-full opacity-45 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[920px]">
          <p className="expertise-reveal flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#FF8C42] uppercase">
            <span className="h-[1px] w-6 bg-[#FF7A2F]" aria-hidden="true" />
            <span>04 / EXPERTISE</span>
          </p>

          <h2 className="expertise-reveal font-display-condensed mt-4 text-[clamp(2.8rem,6.5vw,4.8rem)] leading-[0.95] font-bold text-[#FBF7F2]">
            Architecture <br className="hidden sm:block" />
            behind{' '}
            <span className="relative inline-block">
              <span className="font-script-accent glow-text-warm pr-1 text-[1.12em] font-bold text-[#FF8438]">
                the build.
              </span>
              <svg
                viewBox="0 0 180 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M4 9C52 3 122 2 176 8"
                  stroke="#FF7D34"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <div className="mt-14 divide-y divide-white/12 border-y border-white/12">
            {EXPERTISE_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.num} className="expertise-reveal">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left sm:py-7"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="font-mono text-xs font-semibold text-[#FF8C42] tabular-nums">
                        {item.num}
                      </span>
                      <span
                        className={`text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl ${
                          isOpen
                            ? 'text-[#FBF7F2]'
                            : 'text-[#FBF7F2]/80 group-hover:text-[#FBF7F2]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'border-[#FF7A2F]/60 bg-[#FF6B1A]/18 text-[#FFB07C]'
                          : 'border-white/18 text-[#FBF7F2]/75 group-hover:border-[#FF7A2F]/50 group-hover:text-[#FFB07C]'
                      }`}
                    >
                      {isOpen ? (
                        <X className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <div className="accordion-panel" data-open={isOpen}>
                    <div>
                      <div className="pb-7 pl-9 sm:pl-11">
                        {item.lead && (
                          <p className="font-script-accent text-[28px] leading-tight text-[#FF8F45]">
                            {item.lead}
                          </p>
                        )}
                        <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.68] text-[#FBF7F2]/74">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
