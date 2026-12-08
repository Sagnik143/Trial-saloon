import { SALON_INFO } from '../../data/salon';

/**
 * Proposed typographic brand mark centred on the letters ID.
 * Presented as a design concept for ID Hair and Beauty.
 */
export default function BrandWordmark({
  variant = 'dark',
  size = 'md',
  className = '',
}) {
  const isLight = variant === 'light';
  const sizeStyles = {
    sm: {
      primary: 'text-[1.6rem] leading-none',
      secondary: 'text-[0.55rem] tracking-[0.28em]',
      rule: 'w-5',
    },
    md: {
      primary: 'text-[1.95rem] leading-none',
      secondary: 'text-[0.58rem] tracking-[0.3em]',
      rule: 'w-6',
    },
    lg: {
      primary: 'text-[3.5rem] sm:text-[4.5rem] leading-none',
      secondary: 'text-[0.68rem] sm:text-[0.74rem] tracking-[0.36em]',
      rule: 'w-10',
    },
  }[size];

  return (
    <span
      className={`inline-flex flex-col select-none ${
        isLight ? 'text-[#F6F1E8]' : 'text-[#171714]'
      } ${className}`}
    >
      <span className="inline-flex items-baseline gap-1.5">
        <span
          className={`font-editorial italic font-normal tracking-[0.02em] ${sizeStyles.primary}`}
        >
          {SALON_INFO.wordmarkPrimary}
        </span>
        <span
          className={`inline-block h-[1px] ${sizeStyles.rule} bg-[#682C3B] self-center`}
          aria-hidden="true"
        />
      </span>
      <span
        className={`font-body font-medium uppercase mt-1 ${sizeStyles.secondary} ${
          isLight ? 'text-[#B39B83]' : 'text-[#55524B]'
        }`}
      >
        {SALON_INFO.wordmarkSecondary}
      </span>
    </span>
  );
}
