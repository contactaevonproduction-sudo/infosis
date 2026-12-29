import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  type CertificationItem,
  PROCESS_STEPS,
} from '../data/inphosisData';

gsap.registerPlugin(ScrollTrigger);

const GoogleWordmark: React.FC<{ large?: boolean }> = ({ large = false }) => (
  <span
    className={`font-sans font-semibold tracking-[-0.03em] select-none ${
      large ? 'text-[30px]' : 'text-[22px]'
    }`}
    aria-label="Google"
  >
    <span className="text-[#4285F4]">G</span>
    <span className="text-[#EA4335]">o</span>
    <span className="text-[#FBBC05]">o</span>
    <span className="text-[#4285F4]">g</span>
    <span className="text-[#34A853]">l</span>
    <span className="text-[#EA4335]">e</span>
  </span>
);

const MetaWordmark: React.FC<{ large?: boolean }> = ({ large = false }) => (
  <span
    className={`inline-flex items-center gap-1.5 font-sans font-semibold tracking-[-0.02em] text-[#1C2B33] select-none ${
      large ? 'text-[26px]' : 'text-[20px]'
    }`}
    aria-label="Meta"
  >
    <svg
      viewBox="0 0 36 22"
      fill="none"
      className={large ? 'h-6 w-9' : 'h-4.5 w-7'}
      aria-hidden="true"
    >
      <path
        d="M3.2 14.5C3.2 8.2 7.2 3.4 10.6 3.4C13.6 3.4 15.6 6.2 18 10.4C20.4 6.2 22.4 3.4 25.4 3.4C28.8 3.4 32.8 8.2 32.8 14.5C32.8 17.5 31.1 19 29 19C26.7 19 24.7 17.3 21.8 12.6L18 6.4L14.2 12.6C11.3 17.3 9.3 19 7 19C4.9 19 3.2 17.5 3.2 14.5Z"
        stroke="#0668E1"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <span>Meta</span>
  </span>
);

const AuthenticCertificateCard: React.FC<{
  cert: CertificationItem;
  expanded?: boolean;
}> = ({ cert, expanded = false }) => {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#FCFBFA] text-[#1B1D21] select-none ${
        expanded
          ? 'aspect-[1.414/1] rounded-md border border-[#d6d3ce] shadow-[0_32px_80px_rgba(0,0,0,0.45)]'
          : 'aspect-[1.414/1] rounded-[6px] border border-[#dad6d0]'
      }`}
    >
      {/* Subtle parchment inner frame & geometric micro-border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8px] border border-[#e5e2dc]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12px] border border-[#efece7]"
      />

      {/* Subtle authentic paper texture tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 22% 18%, rgba(255,255,255,0.95) 0%, rgba(247,246,243,0.45) 55%, rgba(238,236,232,0.55) 100%)',
        }}
      />

      {/* Right-side authentic Coursera vertical ribbon */}
      <div
        className={`pointer-events-none absolute top-0 bottom-0 right-[6%] flex flex-col items-center justify-between border-x border-[#c6cbd2]/70 ${
          expanded ? 'w-[19%] pt-8 pb-6' : 'w-[19%] pt-5 pb-4'
        }`}
        style={{
          background: `linear-gradient(180deg, #E8EAED 0%, ${cert.ribbonColor} 65%, #C9CFD6 100%)`,
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 94%, 0 100%)',
        }}
      >
        <div className="text-center leading-tight">
          <p
            className={`font-semibold tracking-[0.22em] text-[#454D57] uppercase ${
              expanded ? 'text-[10px]' : 'text-[6.5px] sm:text-[7.5px]'
            }`}
          >
            Course
          </p>
          <p
            className={`font-bold tracking-[0.16em] text-[#2F3640] uppercase ${
              expanded ? 'text-[11px]' : 'text-[7px] sm:text-[8px]'
            }`}
          >
            Certificate
          </p>
        </div>

        {/* Circular Coursera Official Seal */}
        <div
          className={`flex flex-col items-center justify-center rounded-full border-[1.5px] border-[#66707C]/70 bg-[#F7F8FA]/80 shadow-inner ${
            expanded ? 'h-24 w-24' : 'h-14 w-14 sm:h-[68px] sm:w-[68px]'
          }`}
        >
          <div
            className={`flex flex-col items-center justify-center rounded-full border border-dashed border-[#66707C]/65 text-center ${
              expanded ? 'h-[82px] w-[82px] px-1' : 'h-11 w-11 sm:h-14 sm:w-14'
            }`}
          >
            <span
              className={`font-semibold tracking-[0.12em] text-[#4A5563] uppercase ${
                expanded ? 'text-[6px]' : 'text-[3.8px] sm:text-[4.5px]'
              }`}
            >
              Education for All
            </span>
            <span
              className={`my-0.5 font-extrabold tracking-[0.06em] text-[#0056D2] lowercase ${
                expanded ? 'text-[12px]' : 'text-[7.5px] sm:text-[9px]'
              }`}
            >
              coursera
            </span>
            <span
              className={`font-semibold tracking-[0.1em] text-[#4A5563] uppercase ${
                expanded ? 'text-[5.5px]' : 'text-[3.5px] sm:text-[4px]'
              }`}
            >
              Verified
            </span>
          </div>
        </div>

        <span className="h-4" aria-hidden="true" />
      </div>

      {/* Main Certificate Body (Left 72%) */}
      <div
        className={`relative z-10 flex h-full w-[72%] flex-col justify-between text-left ${
          expanded ? 'px-10 py-9 sm:px-12 sm:py-10' : 'px-6 py-5 sm:px-7 sm:py-6'
        }`}
      >
        {/* Issuer Wordmark */}
        <div className="flex items-center justify-between">
          {cert.issuer === 'Google' ? (
            <GoogleWordmark large={expanded} />
          ) : (
            <MetaWordmark large={expanded} />
          )}
        </div>

        {/* Core Attestation & Biraj Das Name */}
        <div className={expanded ? 'my-auto py-4' : 'my-auto py-2'}>
          <p
            className={`font-medium text-[#5A626D] tabular-nums ${
              expanded ? 'text-xs' : 'text-[8px] sm:text-[9.5px]'
            }`}
          >
            {cert.issuedDate}
          </p>

          <p
            className={`mt-1.5 font-semibold text-[#181B20] ${
              expanded
                ? 'text-3xl sm:text-[34px] leading-tight'
                : 'text-lg sm:text-[22px] leading-tight'
            }`}
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            {cert.recipient}
          </p>

          <p
            className={`mt-1 text-[#636B76] ${
              expanded ? 'text-xs' : 'text-[7.5px] sm:text-[8.5px]'
            }`}
          >
            has successfully completed
          </p>

          <h3
            className={`mt-1 font-bold tracking-[-0.015em] text-[#12151A] ${
              expanded
                ? 'text-xl sm:text-2xl leading-[1.2]'
                : 'text-[12.5px] sm:text-[14.5px] leading-[1.22]'
            }`}
          >
            {cert.title}
          </h3>

          <p
            className={`mt-1.5 max-w-[38ch] leading-[1.35] text-[#6B7280] ${
              expanded ? 'text-[11px]' : 'text-[6.8px] sm:text-[7.8px]'
            }`}
          >
            an online non-credit course authorized by {cert.issuer} and offered
            through {cert.partner}
          </p>
        </div>

        {/* Signature & Verification Footer */}
        <div className="flex items-end justify-between gap-2 border-t border-[#e5e2dc] pt-2.5">
          <div>
            <svg
              viewBox="0 0 112 30"
              fill="none"
              className={expanded ? 'h-7 w-28' : 'h-4.5 w-16 sm:h-5 sm:w-20'}
              aria-hidden="true"
            >
              <path
                d={cert.signaturePath}
                stroke="#1F2937"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="h-[1px] w-24 bg-[#1F2937]/30" aria-hidden="true" />
            <p
              className={`mt-1 font-semibold text-[#1F2937] ${
                expanded ? 'text-[10.5px]' : 'text-[6.8px] sm:text-[7.5px]'
              }`}
            >
              {cert.signatory}
            </p>
            <p
              className={`text-[#6B7280] ${
                expanded ? 'text-[9px]' : 'text-[5.5px] sm:text-[6.2px]'
              }`}
            >
              {cert.signatoryRole}
            </p>
          </div>

          <div className="text-right">
            <p
              className={`text-[#6B7280] ${
                expanded ? 'text-[8.5px]' : 'text-[5.2px] sm:text-[6px]'
              }`}
            >
              Verify at:
            </p>
            <p
              className={`font-mono font-medium text-[#0056D2] ${
                expanded ? 'text-[9px]' : 'text-[5.2px] sm:text-[6px]'
              }`}
            >
              {cert.verifyCode}
            </p>
            <p
              className={`mt-0.5 font-mono text-[#7C848F] tabular-nums ${
                expanded ? 'text-[8px]' : 'text-[5px] sm:text-[5.5px]'
              }`}
            >
              ID: {cert.credentialId}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProcessAndCerts: React.FC = () => {
  const processRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [activeCert, setActiveCert] = useState(0);
  const [expandedCert, setExpandedCert] = useState<CertificationItem | null>(null);
  const [isCertPaused, setIsCertPaused] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (railRef.current && processRef.current) {
        ScrollTrigger.create({
          trigger: '.process-list',
          start: 'top 72%',
          end: 'bottom 58%',
          scrub: 0.55,
          onUpdate: (self) => {
            const p = self.progress;
            if (railRef.current) {
              railRef.current.style.transform = `scaleY(${p})`;
            }
            const stepIdx = Math.min(
              PROCESS_STEPS.length - 1,
              Math.floor(p * PROCESS_STEPS.length * 1.05)
            );
            setActiveStep(stepIdx);
          },
        });
      }

      gsap.fromTo(
        '.certs-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: certsRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || isCertPaused || expandedCert) return;

    const timer = window.setTimeout(() => {
      setActiveCert((prev) => (prev + 1) % CERTIFICATIONS.length);
    }, 3400);

    return () => window.clearTimeout(timer);
  }, [activeCert, isCertPaused, expandedCert]);

  const stepCert = (dir: -1 | 1) => {
    setActiveCert(
      (prev) => (prev + dir + CERTIFICATIONS.length) % CERTIFICATIONS.length
    );
  };

  const currentCert = CERTIFICATIONS[activeCert];

  return (
    <>
      {/* SECTION 07 — Campaign Process ("From brief to scale") with glowing scroll-lit rail */}
      <section
        id="process"
        ref={processRef}
        className="relative overflow-hidden bg-[#090706] px-6 py-24 text-[#FBF7F2] sm:px-10 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="animate-bloom-breathe bloom-dark-orange pointer-events-none absolute top-[45%] left-[84%] h-[760px] w-[620px] rounded-full opacity-65 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[10%] h-[320px] w-[560px] rounded-full opacity-45 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 102, 26, 0.55) 0%, transparent 72%)',
          }}
        />

        <div className="relative mx-auto max-w-[920px]">
          <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#FF8C42] uppercase">
            <span className="h-[1px] w-6 bg-[#FF7A2F]" aria-hidden="true" />
            <span>07 / DEVELOPMENT PROCESS</span>
          </p>

          <h2 className="font-display-condensed mt-4 text-[clamp(2.8rem,6.5vw,4.8rem)] leading-[0.95] font-bold text-[#FBF7F2]">
            From discovery{' '}
            <span className="relative inline-block">
              <span className="font-script-accent glow-text-warm pr-1 text-[1.12em] font-bold text-[#FF8F45]">
                to launch
              </span>
              <svg
                viewBox="0 0 180 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M4 9C56 3 126 3 176 9"
                  stroke="#FF7D34"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <div className="process-list relative mt-14 pl-10 sm:pl-14">
            <div
              className="absolute top-3 bottom-3 left-[7px] w-[2px] rounded-full bg-white/15"
              aria-hidden="true"
            />
            <div
              ref={railRef}
              className="absolute top-3 bottom-3 left-[7px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#FFB478] via-[#FF7A2F] to-[#FF5514] shadow-[0_0_16px_rgba(255,112,32,0.85)]"
              style={{ transform: 'scaleY(0.15)' }}
              aria-hidden="true"
            />

            <div className="space-y-9 sm:space-y-11">
              {PROCESS_STEPS.map((step, idx) => {
                const lit = idx <= activeStep;
                return (
                  <div
                    key={step.num}
                    className={`relative transition-all duration-500 ${
                      lit ? 'opacity-100 translate-x-0' : 'opacity-45 translate-x-1'
                    }`}
                  >
                    <span
                      className={`absolute top-2 -left-[39px] h-3.5 w-3.5 rounded-full transition-all duration-500 sm:-left-[55px] ${
                        lit
                          ? 'glow-node-active bg-[#FFD6B0]'
                          : 'bg-white/25 border border-white/20'
                      }`}
                      aria-hidden="true"
                    />
                    <p
                      className={`font-display-condensed text-2xl font-bold tabular-nums transition-colors ${
                        lit ? 'text-[#FF8C42]' : 'text-white/45'
                      }`}
                    >
                      {step.num}
                    </p>
                    <h3 className="mt-0.5 text-2xl font-bold tracking-tight text-[#FBF7F2] sm:text-[26px]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-[46ch] text-[15px] leading-[1.58] text-[#FBF7F2]/72">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — Authentic Coursera Certifications Carousel (Biraj Das) */}
      <section
        id="certifications"
        ref={certsRef}
        data-surface="light"
        className="relative overflow-hidden bg-[#FAF7F2] px-6 py-24 text-[#141110] sm:px-10 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="animate-bloom-breathe bloom-light-peach pointer-events-none absolute top-[56%] left-1/2 h-[660px] w-[660px] rounded-full blur-[90px]"
        />

        <div className="relative mx-auto max-w-[980px] text-center">
          <p className="certs-reveal text-[11px] font-semibold tracking-[0.22em] text-[#9b4417] uppercase">
            08 / TRAINING
          </p>

          <h2 className="certs-reveal font-display-condensed mt-3 text-[clamp(2.8rem,6vw,4.5rem)] leading-[0.96] font-bold text-[#141110]">
            Certifications
            <span className="text-[#D95314]">.</span>
          </h2>

          {/* 3D Perspective Authentic Certificate Deck (auto-rotates, pauses on hover/focus) */}
          <div
            className="certs-reveal relative mx-auto mt-12 h-[260px] w-full max-w-[820px] sm:h-[365px]"
            onMouseEnter={() => setIsCertPaused(true)}
            onMouseLeave={() => setIsCertPaused(false)}
            onFocus={() => setIsCertPaused(true)}
            onBlur={() => setIsCertPaused(false)}
          >
            {CERTIFICATIONS.map((cert, idx) => {
              const offset = idx - activeCert;
              const wrappedOffset =
                offset > 1
                  ? offset - CERTIFICATIONS.length
                  : offset < -1
                    ? offset + CERTIFICATIONS.length
                    : offset;
              const isCenter = wrappedOffset === 0;
              const isSide = Math.abs(wrappedOffset) === 1;

              return (
                <div
                  key={cert.id}
                  onClick={() => {
                    if (isCenter) {
                      setExpandedCert(cert);
                    } else {
                      setActiveCert(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isCenter) setExpandedCert(cert);
                      else setActiveCert(idx);
                    }
                  }}
                  aria-label={
                    isCenter
                      ? `Open full view of ${cert.title} certificate for ${cert.recipient}`
                      : `View ${cert.title}`
                  }
                  className="group absolute top-1/2 left-1/2 w-[92%] max-w-[500px] cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `translate(-50%, -50%) translateX(${wrappedOffset * 58}%) scale(${isCenter ? 1 : 0.78})`,
                    opacity: isCenter ? 1 : isSide ? 0.48 : 0,
                    zIndex: isCenter ? 20 : 10,
                    filter: isCenter ? 'none' : 'blur(1px)',
                  }}
                >
                  <div
                    className={`relative rounded-[8px] transition-shadow duration-300 ${
                      isCenter
                        ? 'shadow-[0_32px_70px_-18px_rgba(20,14,10,0.28),0_12px_36px_-14px_rgba(230,74,15,0.24)]'
                        : 'shadow-md'
                    }`}
                  >
                    <AuthenticCertificateCard cert={cert} />
                    {isCenter && (
                      <span
                        className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#141110]/85 text-white opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100 hover:bg-[#E64A0F]"
                        aria-hidden="true"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <p className="text-xs font-medium text-[#7a6d64]">
              {currentCert.issuer} · {currentCert.partner} · Awarded to{' '}
              <span className="font-semibold text-[#141110]">
                {currentCert.recipient}
              </span>
            </p>
            <p className="mt-1 text-base font-bold text-[#141110]">
              {currentCert.title}
            </p>

            <div className="mt-6 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => stepCert(-1)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#141110]/12 bg-white text-[#141110] shadow-sm transition-all duration-300 hover:border-[#D95314]/50 hover:text-[#C8430A]"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[44px] text-sm font-semibold text-[#141110] tabular-nums">
                {activeCert + 1} / {CERTIFICATIONS.length}
              </span>
              <button
                type="button"
                onClick={() => stepCert(1)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#141110]/12 bg-white text-[#141110] shadow-sm transition-all duration-300 hover:border-[#D95314]/50 hover:text-[#C8430A]"
                aria-label="Next certificate"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Certificate Lightbox */}
      {expandedCert && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#080707]/86 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedCert.title} certificate`}
          onClick={() => setExpandedCert(null)}
        >
          <div
            className="relative w-full max-w-[780px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setExpandedCert(null)}
              className="absolute -top-12 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#141110] shadow-lg transition-colors hover:bg-[#E64A0F] hover:text-white"
              aria-label="Close certificate view"
            >
              <X className="h-4 w-4" />
            </button>
            <AuthenticCertificateCard cert={expandedCert} expanded />
          </div>
        </div>
      )}
    </>
  );
};
