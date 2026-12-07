import { SALON_INFO } from '../../data/salon';

/**
 * Proposed editorial typographic wordmark for ID Hair and Beauty.
 * Understated, balanced serif-and-tracking pairing without decorative salon clichés.
 */
export default function BrandWordmark({
  variant = 'dark',
  size = 'md',
  className = '',
}) {
  const isLight = variant === 'light';
  const sizeStyles = {
    sm: {
      primary: 'text-[1.65rem] leading-none',
      secondary: 'text-[0.58rem] tracking-[0.26em]',
    },
    md: {
      primary: 'text-[2.05rem] leading-none',
      secondary: 'text-[0.62rem] tracking-[0.28em]',
    },
    lg: {
      primary: 'text-[3.4rem] sm:text-[4.25rem] leading-none',
      secondary: 'text-[0.7rem] sm:text-[0.75rem] tracking-[0.34em]',
    },
  }[size];

  return (
    <span
      className={`inline-flex flex-col select-none ${
        isLight ? 'text-[#F5F2EB]' : 'text-[#242620]'
      } ${className}`}
    >
      <span
        className={`font-editorial italic font-normal tracking-[-0.03em] ${sizeStyles.primary}`}
      >
        {SALON_INFO.wordmarkPrimary}
      </span>
      <span
        className={`font-body font-medium uppercase mt-1 ${sizeStyles.secondary} ${
          isLight ? 'text-[#CEC0AC]' : 'text-[#5F6256]'
        }`}
      >
        {SALON_INFO.wordmarkSecondary}
      </span>
    </span>
  );
}
