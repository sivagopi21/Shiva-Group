interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

const BASE_PREFIX = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const LOGO_ASSET_PATH = `${BASE_PREFIX}assets/aistudio/shiva-logo-transparent.png`;
export const LOGO_DARK_BG_PATH = `${BASE_PREFIX}assets/aistudio/shiva-logo-darkbg.png`;

/**
 * Displays the authentic SHIVA GROUP logo with background removed,
 * preserving exact original proportions with zero distortion.
 */
export function BrandLogo({ variant = 'dark', size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm'
      ? 'h-14'
      : size === 'lg'
        ? 'h-24 sm:h-28'
        : 'h-16 sm:h-[74px]';

  const src = variant === 'light' ? LOGO_DARK_BG_PATH : LOGO_ASSET_PATH;

  return (
    <span className="inline-flex shrink-0 items-center select-none">
      <img
        src={src}
        alt="SHIVA GROUP — Creative, Realty, Education and Finance"
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}
