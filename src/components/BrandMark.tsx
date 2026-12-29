import React from 'react';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  tone = 'light',
  size = 'md',
  animated = false,
  className = '',
}) => {
  const strokeColor = tone === 'light' ? '#FBF7F2' : '#141110';
  const textColor = tone === 'light' ? 'text-[#FBF7F2]/80' : 'text-[#141110]/75';
  const dimensions =
    size === 'sm' ? 'h-7 w-16' : size === 'lg' ? 'h-12 w-28' : 'h-9 w-20';

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <svg
        viewBox="0 0 112 42"
        fill="none"
        className={`${dimensions} transition-colors duration-300`}
        aria-hidden="true"
      >
        <path
          d="M12 31C14 19 20 8 24 8C26 8 22 25 22 30C22 32 25 32 28 28C32 22 37 12 40 12C43 12 38 29 41 29C44 29 52 10 56 10C58 10 54 27 56 30C58 33 65 13 71 13C76 13 70 29 74 29C78 29 85 11 94 14C99 16 96 27 89 28"
          stroke={strokeColor}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={
            animated
              ? {
                  strokeDasharray: 280,
                  strokeDashoffset: 280,
                  animation: 'drawLine 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                }
              : undefined
          }
        />
        <path
          d="M8 35C30 33 68 31 104 33"
          stroke="#FF6B1A"
          strokeWidth="1.8"
          strokeLinecap="round"
          style={
            animated
              ? {
                  strokeDasharray: 110,
                  strokeDashoffset: 110,
                  animation: 'drawLine 1s 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                }
              : undefined
          }
        />
      </svg>
      <span
        className={`-mt-0.5 text-[8px] font-semibold tracking-[0.28em] uppercase transition-colors duration-300 ${textColor}`}
      >
        INFOSIS
      </span>
    </span>
  );
};
