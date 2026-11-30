interface EditorialArtworkProps {
  verticalId: 'design-marketing' | 'real-estate' | 'study-abroad' | 'education-loans';
  className?: string;
}

/**
 * Clean geometric architectural artwork strictly within SHIVA GROUP's blue palette
 * for Insights article headers and visual cards (zero fragile external URLs).
 */
export function EditorialArtwork({ verticalId, className = '' }: EditorialArtworkProps) {
  if (verticalId === 'design-marketing') {
    return (
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full w-full ${className}`}
        role="img"
        aria-label="Design and Marketing geometric composition"
      >
        <defs>
          <linearGradient id="dmBg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1F46" />
            <stop offset="55%" stopColor="#164A9C" />
            <stop offset="100%" stopColor="#258BEE" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#dmBg)" />
        <g opacity="0.14" stroke="#EAF3FF">
          <path d="M0 90H640M0 180H640M0 270H640M160 0V360M320 0V360M480 0V360" />
        </g>
        <rect x="92" y="64" width="210" height="232" rx="12" fill="#FFFFFF" fillOpacity="0.12" stroke="#16B9ED" strokeOpacity="0.55" />
        <circle cx="430" cy="180" r="96" fill="#16B9ED" fillOpacity="0.22" stroke="#EAF3FF" strokeOpacity="0.6" strokeWidth="2" />
        <circle cx="386" cy="180" r="56" fill="#FFFFFF" fillOpacity="0.88" />
        <rect x="122" y="102" width="120" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="122" y="132" width="150" height="8" rx="4" fill="#EAF3FF" fillOpacity="0.55" />
        <rect x="122" y="152" width="110" height="8" rx="4" fill="#EAF3FF" fillOpacity="0.38" />
        <rect x="122" y="232" width="90" height="28" rx="6" fill="#258BEE" />
      </svg>
    );
  }

  if (verticalId === 'real-estate') {
    return (
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full w-full ${className}`}
        role="img"
        aria-label="Real Estate and Interiors architectural silhouette"
      >
        <defs>
          <linearGradient id="reBg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#081838" />
            <stop offset="100%" stopColor="#164A9C" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#reBg)" />
        <path d="M0 300H640" stroke="#16B9ED" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="140" y="76" width="136" height="224" fill="#FFFFFF" fillOpacity="0.14" stroke="#EAF3FF" strokeOpacity="0.55" />
        <rect x="294" y="128" width="110" height="172" fill="#258BEE" fillOpacity="0.34" stroke="#16B9ED" strokeOpacity="0.65" />
        <rect x="422" y="198" width="116" height="102" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="404" y="188" width="152" height="12" fill="#16B9ED" />
        {[104, 136, 168, 200, 232, 264].map((y) => (
          <g key={y}>
            <rect x="160" y={y} width="38" height="16" fill="#EAF3FF" fillOpacity="0.72" />
            <rect x="218" y={y} width="38" height="16" fill="#16B9ED" fillOpacity="0.55" />
          </g>
        ))}
        <circle cx="516" cy="84" r="36" fill="#16B9ED" fillOpacity="0.22" />
      </svg>
    );
  }

  if (verticalId === 'study-abroad') {
    return (
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full w-full ${className}`}
        role="img"
        aria-label="Global education orbital pathway graphic"
      >
        <defs>
          <linearGradient id="saBg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1F46" />
            <stop offset="100%" stopColor="#143D82" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#saBg)" />
        <circle cx="320" cy="180" r="118" fill="#164A9C" fillOpacity="0.5" stroke="#16B9ED" strokeOpacity="0.75" strokeWidth="2" />
        <ellipse cx="320" cy="180" rx="196" ry="56" transform="rotate(-14 320 180)" stroke="#EAF3FF" strokeOpacity="0.5" strokeWidth="1.5" />
        <ellipse cx="320" cy="180" rx="58" ry="118" stroke="#16B9ED" strokeOpacity="0.35" strokeWidth="1.2" />
        <path d="M202 180H438" stroke="#16B9ED" strokeOpacity="0.35" />
        <circle cx="242" cy="136" r="7" fill="#FFFFFF" />
        <circle cx="394" cy="126" r="7" fill="#16B9ED" />
        <circle cx="422" cy="214" r="6" fill="#EAF3FF" />
        <circle cx="268" cy="230" r="6" fill="#258BEE" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label="Education finance ascending architectural staircase"
    >
      <defs>
        <linearGradient id="elBg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAF3FF" />
          <stop offset="100%" stopColor="#CBE2FF" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#elBg)" />
      <rect x="96" y="256" width="84" height="60" rx="4" fill="#164A9C" fillOpacity="0.35" />
      <rect x="190" y="216" width="84" height="100" rx="4" fill="#164A9C" fillOpacity="0.55" />
      <rect x="284" y="176" width="84" height="140" rx="4" fill="#164A9C" fillOpacity="0.78" />
      <rect x="378" y="132" width="84" height="184" rx="4" fill="#258BEE" />
      <rect x="472" y="88" width="84" height="228" rx="4" fill="#0B1F46" />
      <path d="M126 232L514 64" stroke="#16B9ED" strokeWidth="3" strokeDasharray="6 6" />
      <circle cx="514" cy="64" r="10" fill="#16B9ED" />
    </svg>
  );
}
