import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SALON_INFO } from '../../data/salon';
import BrandWordmark from '../ui/BrandWordmark';

export default function Navbar({ onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isLightHeader = scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        mobileOpen
          ? 'bg-[#171714] text-[#F6F1E8]'
          : isLightHeader
            ? 'bg-[#F6F1E8]/95 backdrop-blur-md text-[#171714] border-b border-[#B39B83]/35'
            : 'bg-gradient-to-b from-[#171714]/80 to-transparent text-[#F6F1E8]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="h-[74px] lg:h-[84px] flex items-center justify-between gap-6">
          <a
            href="#home"
            aria-label={`${SALON_INFO.name} — Home`}
            className="shrink-0 py-1"
            onClick={() => setMobileOpen(false)}
          >
            <BrandWordmark variant={isLightHeader ? 'dark' : 'light'} size="md" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`editorial-link text-[0.8125rem] tracking-[0.04em] font-medium py-1 transition-colors ${
                    isLightHeader
                      ? isActive
                        ? 'text-[#682C3B]'
                        : 'text-[#171714]/80 hover:text-[#171714]'
                      : isActive
                        ? 'text-[#FFFDF9]'
                        : 'text-[#F6F1E8]/80 hover:text-[#FFFDF9]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-3 text-[0.78rem] font-medium tracking-[0.06em] uppercase transition-colors duration-300 cursor-pointer group ${
                isLightHeader
                  ? 'bg-[#682C3B] text-[#FFFDF9] hover:bg-[#171714]'
                  : 'bg-[#F6F1E8] text-[#171714] hover:bg-[#682C3B] hover:text-[#FFFDF9]'
              }`}
            >
              <span>Book an Appointment</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer ${
                isLightHeader
                  ? 'border-[#B39B83] text-[#171714] hover:border-[#171714]'
                  : 'border-[#F6F1E8]/35 text-[#F6F1E8] hover:border-[#F6F1E8]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        className="h-[2px] w-full bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#682C3B] transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Full-screen editorial mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-x-0 top-[76px] bottom-0 z-50 bg-[#171714] text-[#F6F1E8] border-t border-[#F6F1E8]/15 flex flex-col justify-between px-6 py-7 overflow-y-auto animate-modal-enter"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col divide-y divide-[#F6F1E8]/12" aria-label="Mobile links">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between py-3.5 text-[#F6F1E8] hover:text-[#B39B83] transition-colors"
              >
                <span className="font-editorial text-[1.9rem] leading-tight">{item.label}</span>
                <span className="text-xs tracking-[0.2em] text-[#B39B83]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 space-y-5 border-t border-[#F6F1E8]/15">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full inline-flex items-center justify-between bg-[#682C3B] text-[#FFFDF9] px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#4F202C] transition-colors cursor-pointer"
            >
              <span>Book an Appointment</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="text-xs text-[#B39B83] space-y-1">
              <p className="text-[#F6F1E8] font-medium">{SALON_INFO.name}</p>
              <p>{SALON_INFO.address.full}</p>
              <p>
                <a href={SALON_INFO.phone.href} className="underline underline-offset-4 text-[#F6F1E8]">
                  {SALON_INFO.phone.display}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
