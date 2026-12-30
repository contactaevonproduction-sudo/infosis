import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MessageCircle,
  Plus,
  Send,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FAQ_ITEMS,
  PORTRAITS,
  PROJECT_TYPES,
} from '../data/inphosisData';
import { BrandMark } from './BrandMark';

gsap.registerPlugin(ScrollTrigger);

interface StoryFaqFooterProps {
  onBackToTop: () => void;
  inquiryOpen: boolean;
  onOpenInquiry: () => void;
  onCloseInquiry: () => void;
}

export const StoryFaqFooter: React.FC<StoryFaqFooterProps> = ({
  onBackToTop,
  inquiryOpen,
  onOpenInquiry,
  onCloseInquiry,
}) => {
  const storyRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState(-1);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    brand: '',
    email: '',
    projectType: PROJECT_TYPES[0] as string,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Polaroid counter-rotation scroll parallax matching frame 00:21
      gsap.fromTo(
        '.polaroid-back',
        { rotate: -13, y: 24 },
        {
          rotate: -6,
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        '.polaroid-front',
        { rotate: 9, y: 36 },
        {
          rotate: 3,
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );

      // Contact circular portrait bloom reveal
      gsap.fromTo(
        '.contact-portrait-reveal',
        { scale: 0.84, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contactRef.current,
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
      if (e.key === 'Escape') onCloseInquiry();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCloseInquiry]);

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hi Biraj, I visited INFOSIS and would like a project quote.',
      formState.name ? `Name: ${formState.name}` : '',
      formState.brand ? `Company / Website: ${formState.brand}` : '',
      formState.email ? `Email: ${formState.email}` : '',
      formState.projectType ? `Project Type: ${formState.projectType}` : '',
      formState.message ? `Details: ${formState.message}` : '',
    ].filter(Boolean);
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
    // Navigate via temporary anchor to avoid popup blockers on window.open
    const link = document.createElement('a');
    link.href = buildWhatsAppUrl();
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <>
      {/* SECTION 09 — Polaroid Portraits & Philosophy ("There's a human behind those dashboards.") */}
      <section
        id="story"
        ref={storyRef}
        data-surface="light"
        className="relative overflow-hidden bg-[#FAF7F2] px-6 py-24 text-[#141110] sm:px-10 sm:py-32"
      >
        <div className="relative mx-auto max-w-[960px]">
          {/* Dual tilted polaroids + spinning burnt-orange starburst matching frame 00:21 */}
          <div className="relative mx-auto flex h-[320px] max-w-[460px] items-center justify-center sm:h-[380px]">
            {/* Spinning 8-point starburst */}
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="animate-slow-spin pointer-events-none absolute top-2 right-2 z-30 h-12 w-12 text-[#D95314] sm:right-0 sm:h-14 sm:w-14"
              aria-hidden="true"
            >
              <path
                d="M32 4V60M4 32H60M12.2 12.2L51.8 51.8M51.8 12.2L12.2 51.8"
                stroke="currentColor"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </svg>

            {/* Back B&W polaroid */}
            <div className="polaroid-back glow-polaroid absolute left-4 top-8 w-[195px] rounded-xl bg-white p-2.5 pb-6 sm:left-6 sm:w-[245px]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#181512]">
                <img
                  src={PORTRAITS.profile}
                  alt="Biraj Das, website developer in Assam and founder of Infosis, monochrome portrait"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_18%] grayscale contrast-115"
                />
              </div>
            </div>

            {/* Front vibrant orange-lit polaroid */}
            <div className="polaroid-front glow-polaroid relative z-20 ml-16 w-[210px] rounded-xl bg-white p-2.5 pb-7 sm:ml-24 sm:w-[265px]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#2a1006]">
                <img
                  src={PORTRAITS.main}
                  alt="Biraj Das, founder of Infosis web and mobile app development agency serving Guwahati, Assam, and India"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>

          {/* Story copy */}
          <div className="mx-auto mt-14 max-w-[680px]">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#9b4417] uppercase">
              <span className="h-[1.5px] w-6 bg-[#D95314]" aria-hidden="true" />
              <span>09 / ABOUT INFOSIS</span>
            </div>

            <h2 className="font-display-condensed mt-4 text-[clamp(2.5rem,5.5vw,4.2rem)] leading-[0.98] font-bold text-[#141110]">
              There&apos;s an{' '}
              <span className="relative inline-block">
                <span className="font-script-accent glow-text-ember pr-1 text-[1.12em] font-bold text-[#C8430A]">
                  engineer
                </span>
                <svg
                  viewBox="0 0 140 12"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M4 8C42 3 94 2 136 8"
                    stroke="#D95314"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              behind <br className="hidden sm:block" />
              every build.
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#3a322c]">
              <p>
                Infosis is a web development &amp; mobile app development agency
                led by Biraj Das, serving businesses in Umrangso, Guwahati,
                Assam, and across India with custom business websites,
                e-commerce stores, Android and iOS apps, POS systems, and
                scalable SaaS products.
              </p>
              <p>
                Every project follows the same clear rhythm: understand the
                workflow first, design intuitive screens, write maintainable
                code, test carefully, deploy cleanly, and support what ships.
              </p>
            </div>

            <div className="mt-9">
              <BrandMark tone="dark" size="lg" animated />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FAQ Accordion (Warm Peach-to-Amber Gradient Wash) */}
      <section
        id="faq"
        data-surface="light"
        className="surface-faq-wash relative overflow-hidden px-6 py-24 text-[#141110] sm:px-10 sm:py-32"
      >
        <div className="relative mx-auto max-w-[920px]">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#8a3a11] uppercase">
            <span className="h-[1.5px] w-6 bg-[#8a3a11]" aria-hidden="true" />
            <span>10 / FAQ</span>
          </div>

          <h2 className="font-display-condensed mt-3 text-[clamp(2.8rem,6vw,4.5rem)] leading-[0.96] font-bold text-[#141110]">
            Before you{' '}
            <span className="relative inline-block">
              <span className="font-script-accent pr-1 text-[1.12em] font-bold text-[#B83B08]">
                ask
              </span>
              <svg
                viewBox="0 0 110 12"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 w-full"
                aria-hidden="true"
              >
                <path
                  d="M4 8C34 3 74 2 106 8"
                  stroke="#B83B08"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <div className="mt-12 divide-y divide-[#141110]/14 border-y border-[#141110]/14">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.num}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left sm:py-6"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs font-semibold text-[#7a330e] tabular-nums">
                        {item.num}
                      </span>
                      <span className="text-[16px] font-bold text-[#141110] transition-colors group-hover:text-[#9b3408] sm:text-lg">
                        {item.title}
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#141110] bg-[#141110] text-white'
                          : 'border-[#141110]/18 bg-white/55 text-[#141110] group-hover:border-[#141110]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="accordion-panel" data-open={isOpen}>
                    <div>
                      <p className="max-w-[60ch] pb-6 pl-8 text-[15px] leading-[1.65] text-[#28160c]/88 sm:pl-11">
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

      {/* SECTION 11 — Concentric Orbital Rings Portrait Reveal & Contact Footer */}
      <footer
        id="contact"
        ref={contactRef}
        className="relative scroll-mt-24 overflow-hidden bg-[#080707] px-6 pt-32 pb-12 text-[#FBF7F2] sm:px-10 sm:pt-40"
      >
        {/* Ambient radial ember behind portrait */}
        <div
          aria-hidden="true"
          className="animate-bloom-breathe bloom-dark-orange pointer-events-none absolute top-[26%] left-1/2 h-[540px] w-[540px] rounded-full opacity-55 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[920px]">
          {/* Concentric rotating orbital rings framing circular portrait */}
          <div className="contact-portrait-reveal relative mx-auto mb-16 flex h-[300px] w-[300px] items-center justify-center sm:h-[340px] sm:w-[340px]">
            <div className="animate-slow-spin pointer-events-none absolute inset-0 rounded-full border border-[#FF7A2F]/22">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FF8C42] shadow-[0_0_12px_rgba(255,112,32,0.9)]" />
            </div>
            <div className="animate-slow-spin-reverse pointer-events-none absolute inset-5 rounded-full border border-[#FF7A2F]/32" />
            <div className="pointer-events-none absolute inset-10 rounded-full border border-[#FF7A2F]/45 shadow-[0_0_40px_rgba(255,102,26,0.22)]" />

            <div className="relative h-[204px] w-[204px] overflow-hidden rounded-full border border-[#FF944D]/45 bg-[#c93808] shadow-[0_24px_60px_rgba(255,94,26,0.3)] sm:h-[232px] sm:w-[232px]">
              <img
                src={PORTRAITS.contact}
                alt="Biraj Das, founder of Infosis — contact for web development and mobile app development in Assam and India"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.06] object-cover object-[center_top]"
              />
            </div>
          </div>

          {/* CTA Copy */}
          <div className="max-w-[680px]">
            <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#FF8C42] uppercase">
              <span className="h-[1px] w-6 bg-[#FF7A2F]" aria-hidden="true" />
              <span>11 / START A PROJECT</span>
            </p>

            <h2 className="font-display-condensed mt-4 text-[clamp(2.9rem,7vw,5.2rem)] leading-[0.94] font-bold text-[#FBF7F2]">
              Great software <br />
              starts with a{' '}
              <span className="relative inline-block">
                <span className="font-script-accent glow-text-warm pr-1 text-[1.12em] font-bold text-[#FF8F45]">
                  conversation
                </span>
                <svg
                  viewBox="0 0 220 14"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1 left-0 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M4 9C66 3 148 3 216 9"
                    stroke="#FF7D34"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-6 max-w-[48ch] text-[15px] leading-[1.65] text-[#FBF7F2]/72">
              Build Your Website. Develop Your App. Launch Your SaaS. Reach out
              to Infosis for custom website development, Android &amp; mobile
              app development, or a tailored quote anywhere in Assam &amp; India.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="glow-cta-dark group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#2b140b]/85 px-7 py-4 text-sm font-semibold text-[#FBF7F2] hover:bg-[#E64A0F]"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFB07C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </button>

              <a
                href={CONTACT_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FF944D]/35 bg-[#E64A0F]/15 px-6 py-4 text-sm font-semibold text-[#FFB07C] transition-all duration-300 hover:border-[#FF7A2F] hover:bg-[#E64A0F] hover:text-white hover:shadow-[0_0_26px_rgba(255,107,26,0.38)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Get a Project Quote</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#FBF7F2]/62">
              {(['Build Your Website', 'Develop Your App', 'Launch Your SaaS'] as const).map(
                (label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setFormState((s) => ({
                        ...s,
                        projectType:
                          idx === 0
                            ? 'Website Development'
                            : idx === 1
                              ? 'App Development'
                              : 'SaaS Development',
                      }));
                      onOpenInquiry();
                    }}
                    className="cursor-pointer transition-colors hover:text-[#FFB07C]"
                  >
                    {idx > 0 && <span className="mr-2.5 opacity-40">·</span>}
                    {label}
                  </button>
                )
              )}
            </div>

            {/* Direct contact rows with real tel/wa/copy actions */}
            <div className="mt-9 flex flex-col items-start gap-3 text-[15px] text-[#FBF7F2]/82">
              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition-colors hover:text-[#FFB07C]"
                >
                  {CONTACT_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="cursor-pointer rounded-md p-1 text-[#FBF7F2]/55 transition-colors hover:text-[#FFB07C]"
                >
                  {copiedField === 'email' ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF944D]">
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={CONTACT_INFO.phoneTel}
                  className="tabular-nums transition-colors hover:text-[#FFB07C]"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="cursor-pointer rounded-md p-1 text-[#FBF7F2]/55 transition-colors hover:text-[#FFB07C]"
                >
                  {copiedField === 'phone' ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF944D]">
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Social links: Instagram @infosis.dev & WhatsApp +91 8812975239 */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @infosis.dev"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-white/5 text-[#FBF7F2] transition-all duration-300 hover:border-[#FF7A2F]/60 hover:bg-[#FF6B1A]/20 hover:text-[#FFB07C] hover:shadow-[0_0_20px_rgba(255,107,26,0.3)]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp +91 8812975239"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FF7A2F]/45 bg-[#E64A0F]/15 text-[#FFB07C] transition-all duration-300 hover:border-[#FF7A2F] hover:bg-[#E64A0F] hover:text-white hover:shadow-[0_0_24px_rgba(255,107,26,0.45)]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-sm font-medium text-[#FBF7F2]/68 transition-colors hover:text-[#FFB07C]"
              >
                @{CONTACT_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Footer Bottom Rail */}
          <div className="mt-20 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
            <div className="flex items-center gap-5">
              <BrandMark tone="light" size="sm" />
              <span className="hidden h-5 w-[1px] bg-white/15 sm:block" />
              <p className="text-xs text-[#FBF7F2]/58">
                INFOSIS · Software, Web, App &amp; SaaS
              </p>
            </div>

            <button
              type="button"
              onClick={onBackToTop}
              className="cursor-pointer rounded-full border border-white/16 bg-white/5 px-5 py-2 text-xs font-semibold text-[#FBF7F2] transition-all duration-300 hover:border-[#FF7A2F]/55 hover:bg-[#E64A0F]/20 hover:text-[#FFB07C]"
            >
              Back to top
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Inquiry Modal */}
      {inquiryOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#080707]/82 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label="Start a conversation with INFOSIS"
          onClick={onCloseInquiry}
        >
          <div
            className="relative w-full max-w-[520px] overflow-hidden rounded-[26px] border border-[#FF944D]/22 bg-[#120d0a] p-6 text-[#FBF7F2] shadow-[0_32px_90px_rgba(0,0,0,0.65),0_0_50px_rgba(230,74,15,0.18)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="bloom-dark-orange pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-55 blur-3xl"
            />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FF8C42] uppercase">
                  New Project
                </p>
                <h3 className="font-display-condensed mt-1 text-3xl font-bold text-[#FBF7F2] sm:text-4xl">
                  Tell us about your{' '}
                  <span className="font-script-accent text-[#FF8F45]">goal.</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseInquiry}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FBF7F2] transition-colors hover:bg-[#E64A0F]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="relative flex flex-col items-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E64A0F]/20 text-[#FF8C42] shadow-[0_0_30px_rgba(255,112,32,0.4)]">
                  <Check className="h-7 w-7" />
                </div>
                <p className="mt-5 text-xl font-bold text-[#FBF7F2]">
                  Ready to send on WhatsApp.
                </p>
                <p className="mt-2 max-w-[36ch] text-sm text-[#FBF7F2]/72">
                  Tap below if WhatsApp didn&apos;t open automatically to send
                  your brief directly to Biraj Das ({CONTACT_INFO.phoneDisplay}).
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-cta-dark inline-flex items-center gap-2 rounded-full bg-[#E64A0F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#ff5f1a]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        brand: '',
                        email: '',
                        projectType: PROJECT_TYPES[0],
                        message: '',
                      });
                      onCloseInquiry();
                    }}
                    className="cursor-pointer rounded-full border border-white/18 bg-white/5 px-5 py-3 text-sm font-medium text-[#FBF7F2]/80 hover:text-white"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#FBF7F2]/70">
                      Your name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Aarav Mehta"
                      className="w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-sm text-[#FBF7F2] placeholder:text-white/30 focus:border-[#FF7A2F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#FBF7F2]/70">
                      Brand / Website
                    </label>
                    <input
                      type="text"
                      value={formState.brand}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, brand: e.target.value }))
                      }
                      placeholder="infosis.studio"
                      className="w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-sm text-[#FBF7F2] placeholder:text-white/30 focus:border-[#FF7A2F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#FBF7F2]/70">
                    Work email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="you@brand.com"
                    className="w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-sm text-[#FBF7F2] placeholder:text-white/30 focus:border-[#FF7A2F] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#FBF7F2]/70">
                    Project type
                  </label>
                  <select
                    value={formState.projectType}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, projectType: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/14 bg-[#1c1410] px-3.5 py-2.5 text-sm text-[#FBF7F2] focus:border-[#FF7A2F] focus:outline-none"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#FBF7F2]/70">
                    Tell us about your project
                  </label>
                  <textarea
                    rows={3}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Share features, target platforms, or timeline..."
                    className="w-full resize-none rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-sm text-[#FBF7F2] placeholder:text-white/30 focus:border-[#FF7A2F] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="glow-cta-dark flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E64A0F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#ff5f1a]"
                >
                  <span>Get a Project Quote</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
