interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

/**
 * Precision SHIVA GROUP brand emblem featuring the blue circular geometric S mark
 * and locked-proportion SHIVA GROUP wordmark. Replace the emblem SVG with an
 * uploaded raster/SVG file here if needed without changing any layout call sites.
 */
export function BrandLogo({ variant = 'dark', size = 'md', showWordmark = true }: BrandLogoProps) {
  const iconDim = size === 'sm' ? 32 : size === 'lg' ? 46 : 38;
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-[17px]';
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#0B1F46]';
  const groupColor = variant === 'light' ? 'text-[#16B9ED]' : 'text-[#164A9C]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="shivaRingGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#164A9C" />
            <stop offset="55%" stopColor="#258BEE" />
            <stop offset="100%" stopColor="#16B9ED" />
          </linearGradient>
          <linearGradient id="shivaInnerGrad" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1F46" />
            <stop offset="100%" stopColor="#164A9C" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill="url(#shivaInnerGrad)" />
        <circle cx="32" cy="32" r="29" stroke="url(#shivaRingGrad)" strokeWidth="3.5" />
        {/* Outer architectural arc */}
        <path
          d="M44.5 22.5C41.8 18.2 37.2 15.5 31.8 15.5C24.2 15.5 18.5 19.9 18.5 25.6C18.5 31.6 24.4 33.4 32.2 34.9C38.6 36.1 42.2 37.5 42.2 41.2C42.2 44.8 38.2 47.5 32.3 47.5C26.5 47.5 22.1 44.7 19.6 40.4"
          stroke="url(#shivaRingGrad)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Crisp white geometric S inner highlight */}
        <path
          d="M43.2 22.5C40.7 18.7 36.6 16.4 31.8 16.4C25.1 16.4 19.8 20.3 19.8 25.5C19.8 30.8 25.3 32.5 32.2 33.8C39.2 35.1 43.4 36.8 43.4 41.2C43.4 45.4 38.8 48.4 32.2 48.4C27.1 48.4 23 45.9 20.7 41.9"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span className={`font-display ${textSize} font-bold tracking-[0.06em] ${wordmarkColor}`}>
          SHIVA <span className={groupColor}>GROUP</span>
        </span>
      )}
    </span>
  );
}
