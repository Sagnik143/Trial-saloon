import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SALON_INFO } from '../../data/salon';
import BrandWordmark from '../ui/BrandWordmark';

export default function Footer({ onOpenEnquiry }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171714] text-[#F6F1E8] border-t border-[#F6F1E8]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F6F1E8]/14">
          <div className="md:col-span-5 space-y-5">
            <a href="#home" aria-label={SALON_INFO.name} className="inline-block">
              <BrandWordmark variant="light" size="lg" />
            </a>
            <p className="text-sm text-[#B39B83] max-w-sm leading-relaxed">
              {SALON_INFO.tagline}. Hairdressing and beauty salon in Railway Estate, Townsville.
            </p>
            <p className="text-xs text-[#B39B83]/80 tracking-[0.04em]">
              Formerly {SALON_INFO.formerName} · {SALON_INFO.address.region}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="text-[0.7rem] tracking-[0.24em] uppercase text-[#B39B83]">Navigation</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="editorial-link text-sm text-[#F6F1E8]/85 hover:text-[#FFFDF9] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-[0.7rem] tracking-[0.24em] uppercase text-[#B39B83]">
              Salon &amp; Enquiries
            </p>
            <div className="space-y-2 text-sm text-[#F6F1E8]/85 leading-relaxed">
              <p className="text-[#FFFDF9] font-medium">{SALON_INFO.name}</p>
              <p>{SALON_INFO.address.full}</p>
              <p>
                <a
                  href={SALON_INFO.phone.href}
                  className="editorial-link text-[#FFFDF9] hover:text-[#B39B83] transition-colors"
                >
                  {SALON_INFO.phone.display}
                </a>
              </p>
              <p className="text-xs text-[#B39B83]/90 pt-1">{SALON_INFO.hours.confirmedNote}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-2 bg-[#682C3B] px-5 py-3 text-xs tracking-[0.1em] uppercase text-[#FFFDF9] hover:bg-[#FFFDF9] hover:text-[#171714] transition-colors duration-300 cursor-pointer group"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 border border-[#F6F1E8]/25 px-4 py-3 text-xs tracking-[0.1em] uppercase text-[#B39B83] hover:text-[#FFFDF9] hover:border-[#F6F1E8] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B39B83]/80 lg:pr-16">
          <p>
            &copy; {new Date().getFullYear()} {SALON_INFO.name}. All rights reserved.
          </p>
          <p>Proposed digital brand concept &amp; presentation for Railway Estate, Townsville.</p>
        </div>
      </div>
    </footer>
  );
}
