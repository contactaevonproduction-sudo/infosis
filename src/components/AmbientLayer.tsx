import React, { useEffect, useRef } from 'react';

export const AmbientLayer: React.FC = () => {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer || !spotRef.current) return;

    const spot = spotRef.current;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      spot.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden h-[480px] w-[480px] rounded-full opacity-[0.12] mix-blend-screen lg:block"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 118, 42, 0.85) 0%, rgba(230, 74, 15, 0.25) 45%, rgba(0,0,0,0) 72%)',
          willChange: 'transform',
        }}
      />
    </>
  );
};
