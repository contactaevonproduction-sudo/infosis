import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: string;
  isLightSurface: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', index: '00' },
  { id: 'results', label: 'Work', index: '01' },
  { id: 'expertise', label: 'Expertise', index: '04' },
  { id: 'story', label: 'About', index: '09' },
  { id: 'contact', label: 'Contact', index: '11' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isLightSurface,
  onNavigate,
  onOpenInquiry,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLinkClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 pt-4 sm:px-8 sm:pt-5">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="pointer-events-auto shrink-0 cursor-pointer transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A]"
            aria-label="INFOSIS Home"
          >
            <BrandMark tone={isLightSurface && !menuOpen ? 'dark' : 'light'} size="sm" />
          </button>

          {/* Reference floating frosted pill capsule */}
          <nav
            aria-label="Primary navigation"
            className="glow-pill-nav pointer-events-auto flex items-center gap-4 rounded-full bg-[#120e0c]/88 px-3.5 py-2 text-[#FBF7F2] backdrop-blur-xl sm:gap-6 sm:px-4"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('hero')}
              className="group relative flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full"
              aria-label="Jump to top"
            >
              <span
                className="absolute inset-0 rounded-full opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,146,74,0.38) 0%, rgba(255,107,26,0.08) 65%, transparent 100%)',
                }}
              />
              <span className="h-[15px] w-[15px] rounded-full border-[2px] border-[#FF7A2F] shadow-[0_0_12px_rgba(255,112,32,0.8)] transition-transform duration-300 group-hover:scale-110" />
            </button>

            <span
              key={activeSection}
              className="min-w-[68px] text-center text-[13px] font-medium tracking-[0.01em] text-[#FBF7F2] whitespace-nowrap"
            >
              {activeSection}
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-8 w-8 shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#FF6B1A]"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="h-4 w-4 text-[#FBF7F2]" />
              ) : (
                <>
                  <span className="h-[1.5px] w-4 rounded-full bg-[#FBF7F2] transition-transform duration-300" />
                  <span className="h-[1.5px] w-4 rounded-full bg-[#FBF7F2] transition-transform duration-300" />
                </>
              )}
            </button>
          </nav>

          {/* Subtle right-side spacer / desktop CTA keeping 3-zone balance */}
          <div className="pointer-events-auto hidden shrink-0 md:block">
            <button
              type="button"
              onClick={onOpenInquiry}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.02em] whitespace-nowrap transition-all duration-300 ${
                isLightSurface && !menuOpen
                  ? 'bg-[#120e0c] text-[#FBF7F2] shadow-[0_10px_28px_rgba(220,82,18,0.22)] hover:bg-[#E64A0F]'
                  : 'glow-cta-dark bg-[#1b1411]/85 text-[#FBF7F2] backdrop-blur-md hover:bg-[#E64A0F]'
              }`}
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial navigation drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#090706]/96 px-6 pt-28 pb-10 text-[#FBF7F2] backdrop-blur-2xl transition-all duration-500 sm:px-12 ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          aria-hidden="true"
          className="bloom-dark-orange pointer-events-none absolute right-[-10%] bottom-[-12%] h-[520px] w-[520px] rounded-full opacity-70 blur-3xl"
        />

        <div className="relative mx-auto flex w-full max-w-[1120px] flex-col gap-3">
          <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#FF8C42] uppercase">
            Navigation
          </p>
          {NAV_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="group flex cursor-pointer items-baseline justify-between border-b border-white/10 py-4 text-left transition-all duration-300 hover:border-[#FF6B1A]/60"
              style={{
                transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms',
                transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
              }}
            >
              <span className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-[#FF8C42]/80 tabular-nums">
                  {item.index}
                </span>
                <span className="font-display-condensed text-5xl font-bold tracking-tight text-[#FBF7F2] transition-colors duration-300 group-hover:text-[#FF8C42] sm:text-6xl">
                  {item.label}
                </span>
              </span>
              <ArrowUpRight className="h-6 w-6 text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF8C42]" />
            </button>
          ))}
        </div>

        <div className="relative mx-auto flex w-full max-w-[1120px] flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#FBF7F2]/65">
            helloinfosiss@gmail.com · +91 8812975239 · @infosis.dev
          </p>
          <a
            href="https://wa.me/918812975239?text=Hi%20Biraj%2C%20I%20visited%20INFOSIS%20and%20would%20like%20to%20discuss%20a%20software%2C%20website%2C%20app%2C%20or%20SaaS%20project."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="glow-cta-dark inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E64A0F] px-6 py-3 text-sm font-semibold text-white"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  );
};
