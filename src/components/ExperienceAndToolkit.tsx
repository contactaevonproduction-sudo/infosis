import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Plus, X } from 'lucide-react';
import {
  CONTACT_INFO,
  EXPERIENCE_ITEMS,
  PORTRAITS,
  TOOLKIT_ACCORDION,
  TOOLKIT_NODES,
} from '../data/inphosisData';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceAndToolkit: React.FC = () => {
  const expRef = useRef<HTMLDivElement>(null);
  const expRailRef = useRef<HTMLDivElement>(null);
  const toolkitRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<'meta' | 'google' | 'creative' | 'reporting'>('meta');
  const [openAcc, setOpenAcc] = useState(0);

  const selectedNode =
    TOOLKIT_NODES.find((n) => n.id === activeNode) ?? TOOLKIT_NODES[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline scroll-drawn rail
      if (expRailRef.current && expRef.current) {
        gsap.fromTo(
          expRailRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.exp-timeline',
              start: 'top 76%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.exp-photo-parallax',
        { y: 26, scale: 1.06 },
        {
          y: -18,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: expRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        '.exp-item-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.exp-timeline',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Toolkit reveal
      gsap.fromTo(
        '.toolkit-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: toolkitRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const buildPackageQuoteUrl = (trackTitle: string, tierName: string) =>
    `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      `Hi Biraj, I would like a project quote from INFOSIS for ${trackTitle} — ${tierName}.`
    )}`;

  return (
    <>
      {/* SECTION 05 — Software Development Pricing Packages (Signature Vertical Peach-to-Orange Wash) */}
      <section
        id="experience"
        ref={expRef}
        data-surface="light"
        className="surface-peach-wash relative overflow-hidden px-6 py-24 text-[#141110] sm:px-10 sm:py-32"
      >
        <div className="relative mx-auto max-w-[920px]">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#7a330e] uppercase">
            <span className="h-[1.5px] w-6 bg-[#7a330e]" aria-hidden="true" />
            <span>05 / PRICING PACKAGES</span>
          </div>

          <h2 className="font-display-condensed mt-3 text-[clamp(2.8rem,6vw,4.5rem)] leading-[0.96] font-bold text-[#141110]">
            Transparent{' '}
            <span className="relative inline-block">
              <span className="font-script-accent pr-1 text-[1.12em] font-bold text-[#141110]">
                packages.
              </span>
              <svg
                viewBox="0 0 180 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M4 9C52 4 126 3 176 9"
                  stroke="#B83B08"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Parallax studio portrait frame matching frame 00:13 */}
          <div className="mt-10 overflow-hidden rounded-[22px] border border-[#141110]/12 bg-[#1a0d08] shadow-[0_28px_65px_-22px_rgba(88,28,4,0.45)]">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={PORTRAITS.laptopCenter}
                alt="Biraj Das of Infosis developing custom websites, e-commerce platforms, and mobile apps in Assam, India"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="exp-photo-parallax h-full w-full object-cover object-[center_20%]"
              />
            </div>
          </div>

          {/* Scroll-drawn Pricing Packages Timeline */}
          <div className="exp-timeline relative mt-14 pl-9 sm:pl-12">
            <div
              className="absolute top-2 bottom-2 left-[7px] w-[2px] rounded-full bg-[#141110]/18"
              aria-hidden="true"
            />
            <div
              ref={expRailRef}
              className="absolute top-2 bottom-2 left-[7px] w-[2px] origin-top rounded-full bg-[#141110]"
              aria-hidden="true"
            />

            <div className="space-y-14">
              {EXPERIENCE_ITEMS.map((item) => (
                <div key={item.period} className="exp-item-reveal relative">
                  <span
                    className="absolute top-1.5 -left-[35px] h-4 w-4 rounded-full border-[3px] border-[#FFD3A6] bg-[#141110] shadow-[0_0_12px_rgba(20,17,16,0.3)] sm:-left-[47px]"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#4e220c] uppercase tabular-nums">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#141110] sm:text-[28px]">
                    {item.org}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#2a150b]/85">
                    {item.role}
                  </p>
                  <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.6] text-[#24130b]/82">
                    {item.description}
                  </p>

                  {/* Modular editable package cards */}
                  <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                    {item.tiers.map((tier) => (
                      <div
                        key={tier.name}
                        className="flex flex-col justify-between rounded-2xl border border-[#141110]/14 bg-[#FFFBF6]/88 p-5 shadow-[0_14px_34px_-18px_rgba(68,22,4,0.3)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-lg font-extrabold tracking-tight text-[#141110]">
                              {tier.name}
                            </h4>
                            <span className="shrink-0 font-mono text-[11px] font-semibold text-[#7a330e] tabular-nums">
                              {tier.timeline}
                            </span>
                          </div>
                          <p className="font-display-condensed mt-1.5 text-3xl font-bold text-[#B83B08] tabular-nums">
                            {tier.price}
                          </p>
                          <ul className="mt-3.5 space-y-1.5 text-[13px] leading-[1.45] text-[#2b1a12]/88">
                            {tier.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B83B08]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-3 border-t border-[#141110]/10 pt-2.5 text-[11.5px] font-medium text-[#4a2b1c]">
                            Deliverable: {tier.deliverables}
                          </p>
                        </div>

                        <a
                          href={buildPackageQuoteUrl(item.org, tier.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141110] px-4 py-2.5 text-xs font-semibold text-[#FBF7F2] transition-colors duration-300 hover:bg-[#C8430A]"
                        >
                          <span>Get a Project Quote</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — Tech Stack & Capabilities Orbital Diagram */}
      <section
        id="toolkit"
        ref={toolkitRef}
        data-surface="light"
        className="relative overflow-hidden bg-[#FAF7F2] px-6 py-24 text-[#141110] sm:px-10 sm:py-32"
      >
        <div className="relative mx-auto max-w-[920px]">
          <div className="toolkit-reveal flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#9b4417] uppercase">
            <span className="h-[1.5px] w-6 bg-[#D95314]" aria-hidden="true" />
            <span>06 / TECH STACK &amp; CAPABILITIES</span>
          </div>

          <h2 className="toolkit-reveal font-display-condensed mt-3 text-[clamp(2.8rem,6vw,4.4rem)] leading-[0.96] font-bold text-[#141110]">
            Our{' '}
            <span className="relative inline-block">
              <span className="font-script-accent glow-text-ember pr-1 text-[1.12em] font-bold text-[#C8430A]">
                toolkit
              </span>
              <svg
                viewBox="0 0 150 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M4 9C44 4 102 3 146 9"
                  stroke="#D95314"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Interactive Orbital Hub Diagram matching frame 00:15 */}
          <div className="toolkit-reveal relative mx-auto mt-12 h-[290px] w-full max-w-[540px] sm:h-[320px]">
            {/* Warm central halo behind Engineering hub */}
            <div
              aria-hidden="true"
              className="animate-bloom-breathe bloom-light-peach pointer-events-none absolute top-1/2 left-1/2 h-[260px] w-[260px] rounded-full blur-2xl"
            />

            {/* Curved SVG connector lines lighting up for active node */}
            <svg
              viewBox="0 0 540 300"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {[
                { id: 'meta', d: 'M88 46 Q175 110 266 150' },
                { id: 'google', d: 'M452 46 Q365 110 274 150' },
                { id: 'creative', d: 'M88 254 Q175 190 266 150' },
                { id: 'reporting', d: 'M452 254 Q365 190 274 150' },
              ].map((line) => {
                const active = activeNode === line.id;
                return (
                  <path
                    key={line.id}
                    d={line.d}
                    stroke={active ? '#C8430A' : '#E2C3AD'}
                    strokeWidth={active ? '2.4' : '1.4'}
                    strokeLinecap="round"
                    style={{
                      transition: 'stroke 320ms ease, stroke-width 320ms ease',
                      filter: active
                        ? 'drop-shadow(0 0 8px rgba(220, 82, 18, 0.42))'
                        : undefined,
                    }}
                  />
                );
              })}
            </svg>

            {/* Center glowing handwritten label */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="font-script-accent glow-text-ember text-4xl font-bold text-[#B83B08] sm:text-5xl">
                Engineering
              </span>
            </div>

            {/* Four clickable node pills */}
            {TOOLKIT_NODES.map((node) => {
              const active = activeNode === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node.id)}
                  className={`absolute cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300 sm:px-6 ${node.position} ${
                    active
                      ? 'bg-[#141110] text-[#FBF7F2] shadow-[0_12px_28px_rgba(20,17,16,0.28),0_0_20px_rgba(255,112,32,0.3)] scale-[1.04]'
                      : 'border border-[#141110]/12 bg-white text-[#141110] shadow-sm hover:border-[#D95314]/50 hover:text-[#C8430A]'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>

          {/* Active node detail readout */}
          <div
            key={selectedNode.id}
            className="mx-auto mt-6 max-w-[540px] border-t border-[#141110]/10 pt-5 text-center transition-opacity duration-300 sm:text-left"
          >
            <p className="text-base font-semibold text-[#141110]">
              {selectedNode.description}
            </p>
            <p className="mt-1.5 text-sm leading-[1.6] text-[#5e5249]">
              {selectedNode.detail}
            </p>
          </div>

          {/* Toolkit Accordions */}
          <div className="toolkit-reveal mt-14 divide-y divide-[#141110]/12 border-y border-[#141110]/12">
            {TOOLKIT_ACCORDION.map((item, idx) => {
              const isOpen = openAcc === idx;
              return (
                <div key={item.num}>
                  <button
                    type="button"
                    onClick={() => setOpenAcc(isOpen ? -1 : idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-xl font-bold tracking-tight transition-colors ${
                        isOpen
                          ? 'text-[#B83B08]'
                          : 'text-[#141110] group-hover:text-[#B83B08]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'border-[#141110]/20 bg-[#141110] text-white'
                          : 'border-[#141110]/15 bg-white text-[#141110] group-hover:border-[#D95314]/50'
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
                      <p className="max-w-[58ch] pb-6 text-[15px] leading-[1.65] text-[#51463e]">
                        {item.body}
                      </p>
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
