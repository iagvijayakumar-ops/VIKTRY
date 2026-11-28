import React from 'react';

interface ViktryLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

/**
 * Minimalist Geometric VIKTRY Emblem
 * Precision dual-wing "V" apex mark with inner athletic chevron cut.
 */
export const ViktryLogo: React.FC<ViktryLogoProps> = ({
  size = 'md',
  showWordmark = true,
  subtitle,
  className = ''
}) => {
  const boxSizes = {
    sm: 'w-8 h-8 rounded-xl',
    md: 'w-9 h-9 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl'
  }[size];

  const svgSizes = {
    sm: 'w-5 h-5',
    md: 'w-5 h-5',
    lg: 'w-7 h-7'
  }[size];

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl'
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`${boxSizes} relative flex items-center justify-center bg-black/80 border border-white/15 shadow-lg overflow-hidden shrink-0`}
        style={{
          boxShadow: '0 0 18px var(--vk-accent-glow, rgba(198,255,0,0.22))'
        }}
      >
        <svg
          className={svgSizes}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="VIKTRY Logo"
        >
          {/* Outer Precision V Wing */}
          <path
            d="M5 7L18 30L31 7H25.2L18 20.2L10.8 7H5Z"
            fill="var(--vk-accent, #C6FF00)"
          />
          {/* Inner Floating Apex Shard */}
          <path
            d="M14.2 7L18 14L21.8 7H14.2Z"
            fill="var(--vk-secondary, #00E5FF)"
          />
        </svg>
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`${textSizes} font-extrabold tracking-tight text-white`}
          >
            VIKTRY
          </span>
          {subtitle && (
            <span className="text-[10px] font-medium text-slate-400 tracking-wide mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
