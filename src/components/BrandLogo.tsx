interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const LOGO_ASSET_PATH = '/assets/aistudio/siva__925ef530.png';

/**
 * Displays the authentic uploaded SHIVA GROUP logo preserving original aspect ratio
 * and proportions with zero redrawing, recoloring, or distortion.
 */
export function BrandLogo({ variant = 'dark', size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm' ? 'h-11' : size === 'lg' ? 'h-20' : 'h-14';

  if (variant === 'light') {
    return (
      <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-2.5 py-1.5 shadow-sm select-none">
        <img
          src={LOGO_ASSET_PATH}
          alt="SHIVA GROUP — Creative, Realty, Education and Finance"
          className={`${heightClass} w-auto object-contain`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center select-none">
      <img
        src={LOGO_ASSET_PATH}
        alt="SHIVA GROUP — Creative, Realty, Education and Finance"
        className={`${heightClass} w-auto object-contain mix-blend-multiply`}
      />
    </span>
  );
}
