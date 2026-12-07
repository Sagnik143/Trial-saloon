import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SALON_INFO } from '../../data/salon';
import BrandWordmark from '../ui/BrandWordmark';

export default function Footer({ onOpenEnquiry }) {
  return (
    <footer className="bg-[#242620] text-[#F5F2EB] border-t border-[#F5F2EB]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F5F2EB]/14">
          {/* Brand identity column */}
          <div className="md:col-span-5 space-y-5">
            <a href="#home" aria-label={SALON_INFO.name} className="inline-block">
              <BrandWordmark variant="light" size="lg" />
            </a>
            <p className="text-sm text-[#CEC0AC] max-w-sm leading-relaxed">
              {SALON_INFO.tagline}. Thoughtful hair colour, effortless texture and calm beauty rituals
              in Railway Estate, Townsville.
            </p>
            <p className="text-xs text-[#CEC0AC]/75 tracking-[0.04em]">
              Formerly known as {SALON_INFO.formerName} · {SALON_INFO.rating.score} ★ from{' '}
              {SALON_INFO.rating.reviewCount} {SALON_INFO.rating.source}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[0.7rem] tracking-[0.22em] uppercase text-[#CEC0AC]">Navigation</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="editorial-link text-sm text-[#F5F2EB]/85 hover:text-[#F5F2EB] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Enquire */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[0.7rem] tracking-[0.22em] uppercase text-[#CEC0AC]">
              Salon &amp; Enquiries
            </p>
            <div className="space-y-2 text-sm text-[#F5F2EB]/85 leading-relaxed">
              <p className="text-[#F5F2EB] font-medium">{SALON_INFO.name}</p>
              <p>{SALON_INFO.address.full}</p>
              <p>
                <a
                  href={SALON_INFO.phone.href}
                  className="editorial-link text-[#F5F2EB] hover:text-[#CEC0AC] transition-colors"
                >
                  {SALON_INFO.phone.display}
                </a>
              </p>
              <p className="text-xs text-[#CEC0AC]/85 pt-1">{SALON_INFO.hours.confirmedNote}</p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-2 border border-[#CEC0AC]/45 px-5 py-3 text-xs tracking-[0.1em] uppercase text-[#F5F2EB] hover:bg-[#F5F2EB] hover:text-[#242620] transition-colors duration-300 cursor-pointer group"
              >
                <span>Appointment enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom baseline */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#CEC0AC]/75">
          <p>
            &copy; {new Date().getFullYear()} {SALON_INFO.name}. All rights reserved.
          </p>
          <p>Proposed digital brand concept &amp; demonstration for Railway Estate, Townsville.</p>
        </div>
      </div>
    </footer>
  );
}
