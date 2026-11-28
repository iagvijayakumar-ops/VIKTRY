import React from 'react';

interface VijtryLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

/**
 * Minimalist Geometric VIJTRY Emblem
 * Tagline: "Own the rep. Claim the victory."
 * Consumes semantic 19-theme design tokens.
 */
export const VijtryLogo: React.FC<VijtryLogoProps> = ({
  size = 'md',
  showWordmark = true,
  subtitle,
  className = ''
}) => {
  const boxSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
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
        className={`${boxSizes} relative flex items-center justify-center overflow-hidden shrink-0`}
        style={{
          backgroundColor: 'var(--bg-elevated, #0E121A)',
          borderRadius: 'var(--radius-control, 12px)',
          border: 'var(--border-width, 1px) var(--border-style, solid) var(--border-color, rgba(255,255,255,0.15))',
          boxShadow: 'var(--shadow-card, 0 4px 14px rgba(0,0,0,0.25))'
        }}
      >
        <svg
          className={svgSizes}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="VIJTRY Logo"
        >
          {/* Outer Precision V Wing */}
          <path
            d="M5 7L18 30L31 7H25.2L18 20.2L10.8 7H5Z"
            fill="var(--accent-primary, #C6FF00)"
          />
          {/* Inner Floating Apex Shard */}
          <path
            d="M14.2 7L18 14L21.8 7H14.2Z"
            fill="var(--accent-secondary, #00E5FF)"
          />
        </svg>
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`${textSizes} font-extrabold tracking-tight`}
            style={{
              color: 'var(--text-primary, #F8FAFC)',
              fontFamily: 'var(--font-display, inherit)'
            }}
          >
            VIJTRY
          </span>
          {subtitle && (
            <span
              className="text-[10px] font-medium tracking-wide mt-0.5"
              style={{ color: 'var(--text-secondary, #94A3B8)' }}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export const ViktryLogo = VijtryLogo;
