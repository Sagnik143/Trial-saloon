import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SALON_INFO } from '../../data/salon';
import BrandWordmark from '../ui/BrandWordmark';

export default function Navbar({ onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F5F2EB]/95 backdrop-blur-sm border-b border-[#CEC0AC]/60'
          : 'bg-[#F5F2EB] border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="h-[78px] lg:h-[88px] flex items-center justify-between gap-6">
          <a
            href="#home"
            aria-label={`${SALON_INFO.name} — Home`}
            className="shrink-0 py-1 focus-visible:outline-[#656D55]"
          >
            <BrandWordmark size="md" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9 xl:gap-11"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link text-[0.875rem] tracking-[0.02em] font-medium text-[#242620]/85 hover:text-[#242620] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="hidden sm:inline-flex items-center gap-2.5 bg-[#242620] text-[#F5F2EB] px-5 py-3 text-[0.8125rem] font-medium tracking-[0.04em] hover:bg-[#4E5541] transition-colors duration-300 cursor-pointer group"
            >
              <span>Appointment enquiry</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#CEC0AC] text-[#242620] hover:border-[#242620] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile full-screen architectural drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-x-0 top-[78px] bottom-0 z-50 bg-[#F5F2EB] border-t border-[#CEC0AC]/70 flex flex-col justify-between px-6 py-8 overflow-y-auto"
          role="dialog"
          aria-label="Mobile menu"
        >
          <nav className="flex flex-col divide-y divide-[#CEC0AC]/60" aria-label="Mobile navigation">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-baseline justify-between py-4 text-[#242620] hover:text-[#656D55] transition-colors"
              >
                <span className="font-editorial text-[2rem] leading-tight">{item.label}</span>
                <span className="text-xs tracking-[0.18em] text-[#5F6256]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-6 border-t border-[#CEC0AC]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full inline-flex items-center justify-between bg-[#242620] text-[#F5F2EB] px-6 py-4 text-sm font-medium tracking-[0.04em] hover:bg-[#4E5541] transition-colors cursor-pointer"
            >
              <span>Request an appointment</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="text-sm text-[#43463C] space-y-1.5">
              <p className="font-medium text-[#242620]">{SALON_INFO.name}</p>
              <p>{SALON_INFO.address.full}</p>
              <p>
                <a href={SALON_INFO.phone.href} className="underline underline-offset-4">
                  {SALON_INFO.phone.display}
                </a>
              </p>
              <p className="text-xs text-[#5F6256] pt-1">{SALON_INFO.hours.confirmedNote}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
