import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight } from 'lucide-react';
import { HERO_BEATS } from '../data/inphosisData';

gsap.registerPlugin(ScrollTrigger);

interface HeroIntroProps {
  onExploreWork: () => void;
  onSkipIntro: () => void;
  onStepToY?: (y: number) => void;
}

export const HeroIntro: React.FC<HeroIntroProps> = ({
  onExploreWork,
  onSkipIntro,
  onStepToY,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const magneticBtnRef = useRef<HTMLButtonElement>(null);
  const activeBeatRef = useRef(0);
  const isSteppingRef = useRef(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const [scrollFraction, setScrollFraction] = useState(0);

  useEffect(() => {
    let trigger: ScrollTrigger | null = null;
    const totalBeats = HERO_BEATS.length;

    const ctx = gsap.context(() => {
      // Subtle opening arrival on first load
      gsap.fromTo(
        '.hero-initial-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Pinned 4-beat scrollytelling timeline with strict 1-beat snap steps
      trigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * (totalBeats - 1)}`,
        pin: true,
        scrub: 0.35,
        anticipatePin: 1,
        snap: {
          snapTo: 1 / (totalBeats - 1),
          duration: { min: 0.28, max: 0.48 },
          delay: 0.04,
          ease: 'power2.out',
        },
        onUpdate: (self) => {
          const p = self.progress;
          setScrollFraction(p);
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(
              1 / totalBeats,
              (p * (totalBeats - 1) + 1) / totalBeats
            )})`;
          }
          const idx = Math.min(
            totalBeats - 1,
            Math.max(0, Math.round(p * (totalBeats - 1)))
          );
          if (idx !== activeBeatRef.current) {
            activeBeatRef.current = idx;
            setActiveBeat(idx);
          }
        },
      });
    }, wrapperRef);

    // One wheel gesture = exactly one Hero beat change
    const handleWheel = (e: WheelEvent) => {
      if (!trigger || !trigger.isActive) return;
      if (Math.abs(e.deltaY) < 12) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const current = activeBeatRef.current;
      const next = current + dir;

      // Allow normal page scroll out of the hero at beat 0 (up) or last beat (down)
      if (next < 0 || next >= totalBeats) return;

      e.preventDefault();
      e.stopPropagation();

      if (isSteppingRef.current) return;
      isSteppingRef.current = true;

      activeBeatRef.current = next;
      setActiveBeat(next);

      const targetProgress = next / (totalBeats - 1);
      const targetY =
        trigger.start + (trigger.end - trigger.start) * targetProgress;

      if (onStepToY) {
        onStepToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }

      window.setTimeout(() => {
        isSteppingRef.current = false;
      }, 650);
    };

    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });

    return () => {
      window.removeEventListener('wheel', handleWheel, { capture: true });
      ctx.revert();
    };
  }, [onStepToY]);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    gsap.to(btn, {
      x: x * 0.22,
      y: y * 0.22,
      duration: 0.28,
      ease: 'power2.out',
    });
  };

  const handleMagneticLeave = () => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.45)' });
  };

  const currentBeat = HERO_BEATS[activeBeat];

  return (
    <section
      id="hero"
      ref={wrapperRef}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#080707] text-[#FBF7F2]"
    >
      {/* Cross-fading full-bleed studio portrait stack with glowing orange lighting */}
      {HERO_BEATS.map((beat, idx) => {
        const isActive = idx === activeBeat;
        const driftX = (scrollFraction - idx * 0.25) * (idx % 2 === 0 ? -18 : 18);
        return (
          <div
            key={beat.id}
            className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ease-out"
            style={{ opacity: isActive ? 1 : 0 }}
            aria-hidden={!isActive}
          >
            {/* Ambient animated orange radial halo behind portrait */}
            <div
              className={`animate-bloom-breathe bloom-dark-orange absolute h-[76vw] max-h-[820px] w-[76vw] max-w-[820px] rounded-full blur-3xl ${beat.bloomPosition}`}
            />
            <img
              src={beat.image}
              alt={
                [
                  'Biraj Das, founder of Infosis web development and mobile app agency in Assam, India',
                  'Biraj Das at Infosis studio desk building custom business websites and Android apps',
                  'Infosis software developer coding web and mobile applications on laptop',
                  'Biraj Das leading full-stack web, e-commerce, and SaaS development at Infosis',
                ][idx] ?? `Infosis web and mobile app development studio — ${beat.line1}`
              }
              decoding="async"
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              className={`h-full w-full ${beat.imageClass} transition-transform duration-[1100ms] ease-out`}
              style={{
                transform: `scale(${isActive ? (beat.imageClass.includes('scale-[1.2]') ? 1.24 : beat.imageClass.includes('scale-') ? 1.12 : 1.04) : 1.14}) translate3d(${driftX}px, 0, 0)`,
              }}
            />
            {/* Warm color grading overlay preserving studio orange luminescence */}
            <div
              className="absolute inset-0 mix-blend-soft-light"
              style={{
                background:
                  'radial-gradient(circle at 58% 30%, rgba(255, 130, 48, 0.55), transparent 62%)',
              }}
            />
          </div>
        );
      })}

      {/* Signature layered burnt-sienna-to-noir scrim for razor-sharp text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,8,6,0.34) 0%, rgba(16,8,5,0.06) 28%, rgba(42,14,6,0.38) 54%, rgba(20,9,6,0.88) 76%, rgba(8,7,7,0.98) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,6,5,0.68) 0%, rgba(10,6,5,0.18) 46%, rgba(10,6,5,0.12) 100%)',
        }}
      />

      {/* Ambient lower glowing ember wash matching reference hero bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-[18%] h-[340px] w-[640px] rounded-full opacity-55 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 94, 26, 0.65) 0%, rgba(168, 42, 8, 0.25) 55%, transparent 80%)',
        }}
      />

      {/* Copy container */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1320px] flex-col justify-end px-6 pb-24 sm:px-10 sm:pb-28 lg:pb-28">
        <div
          className={`max-w-[660px] transition-all duration-700 ${
            currentBeat.textAlign === 'right'
              ? 'lg:ml-auto lg:text-right'
              : 'mr-auto text-left'
          }`}
        >
          {/* Kicker with warm hairline */}
          <div
            key={`kicker-${currentBeat.id}`}
            className={`hero-initial-reveal mb-4 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#FFB07C]/90 uppercase ${
              currentBeat.textAlign === 'right' ? 'lg:justify-end' : 'justify-start'
            }`}
          >
            <span className="h-[1px] w-7 bg-[#FF7A2F]" aria-hidden="true" />
            <span>{currentBeat.kicker}</span>
          </div>

          {/* Monumental condensed + handwritten glowing accent headline */}
          <h1
            key={`headline-${currentBeat.id}`}
            className="hero-initial-reveal font-display-condensed text-[clamp(3.1rem,8.4vw,6.2rem)] leading-[0.94] font-bold text-[#FBF7F2] text-balance"
          >
            <span className="block drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
              {currentBeat.line1}
            </span>
            <span className="mt-0.5 block">
              {currentBeat.line2Prefix && (
                <span className="mr-3 drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
                  {currentBeat.line2Prefix}
                </span>
              )}
              <span className="relative inline-block">
                <span
                  className="font-script-accent glow-text-warm inline-block pr-2 text-[1.12em] leading-[0.82] font-bold"
                  style={{
                    background:
                      'linear-gradient(180deg, #FFE2C4 0%, #FFB070 46%, #FF7730 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  {currentBeat.scriptWord}
                </span>
                {/* Hand-drawn spark rays on beat 1 matching reference "growth" */}
                {activeBeat === 0 && (
                  <svg
                    viewBox="0 0 36 36"
                    fill="none"
                    className="animate-ray-pop pointer-events-none absolute -top-2 -right-6 h-7 w-7 text-[#FFD0A1]"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 22L16 12M12 29L25 22M1 12L8 4"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
                {/* Animated SVG brush swoosh underline */}
                <svg
                  key={`underline-${currentBeat.id}`}
                  viewBox="0 0 220 18"
                  fill="none"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12C54 5 132 3 214 9"
                    stroke="#FF7D34"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 220,
                      strokeDashoffset: 220,
                      animation: 'drawLine 0.85s 0.12s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                      filter: 'drop-shadow(0 0 8px rgba(255, 118, 42, 0.72))',
                    }}
                  />
                </svg>
              </span>
            </span>
          </h1>

          {/* Supporting paragraph */}
          <p
            key={`desc-${currentBeat.id}`}
            className={`hero-initial-reveal mt-6 max-w-[46ch] text-[15px] leading-[1.6] text-[#FBF7F2]/80 sm:text-base ${
              currentBeat.textAlign === 'right' ? 'lg:ml-auto' : ''
            }`}
          >
            {currentBeat.description}
          </p>

          {/* Primary magnetic glowing CTA (Beat 1) */}
          {activeBeat === 0 && (
            <div className="hero-initial-reveal mt-8">
              <button
                ref={magneticBtnRef}
                type="button"
                onClick={onExploreWork}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="glow-cta-dark group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#3a1609]/60 px-6 py-3.5 text-sm font-semibold text-[#FBF7F2] backdrop-blur-md hover:bg-[#E64A0F]"
              >
                <span>Start Your Project</span>
                <ChevronRight className="h-4 w-4 text-[#FFB07C] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
              </button>
            </div>
          )}

          {/* Subtle beat progress dots for visual storytelling clarity */}
          <div
            className={`mt-7 flex items-center gap-2 ${
              currentBeat.textAlign === 'right' ? 'lg:justify-end' : 'justify-start'
            }`}
          >
            {HERO_BEATS.map((b, i) => (
              <span
                key={b.id}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  i === activeBeat
                    ? 'w-8 bg-[#FF7A2F] shadow-[0_0_12px_rgba(255,112,32,0.85)]'
                    : 'w-2.5 bg-white/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Reference bottom pinned rail: SCROLL line + Skip Intro */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-6 pb-6 sm:px-10 sm:pb-7">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#FBF7F2]/65 uppercase">
              Scroll
            </span>
            <div className="relative h-[2px] w-28 overflow-hidden rounded-full bg-white/18 sm:w-44">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#FF944D] to-[#FF5E14] shadow-[0_0_10px_rgba(255,107,26,0.9)]"
                style={{ transform: 'scaleX(0.14)' }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onSkipIntro}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/25 bg-[#120b08]/65 px-4 py-2 text-xs font-semibold text-[#FBF7F2] backdrop-blur-md transition-all duration-300 hover:border-[#FF7A2F]/70 hover:bg-[#E64A0F]/25 hover:shadow-[0_0_24px_rgba(255,107,26,0.3)]"
          >
            <span>Skip Intro</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
