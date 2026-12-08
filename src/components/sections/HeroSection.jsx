import { useEffect, useRef } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';
import { attachMagnetic, gsap, prefersReducedMotion } from '../../utils/motion';

export default function HeroSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const detachMagnetic = attachMagnetic(ctaRef.current, 0.18);
    if (prefersReducedMotion()) return detachMagnetic;

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-bg-img', { scale: 1.05 }, { scale: 1, duration: 1.1, ease: 'power3.out' });
      gsap.fromTo(
        '.hero-line',
        { y: 20 },
        { y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.hero-fade',
        { y: 12 },
        { y: 0, duration: 0.55, stagger: 0.06, delay: 0.1, ease: 'power3.out' }
      );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (!bgRef.current || !sectionRef.current) return;
        gsap.to(bgRef.current, {
          yPercent: 8,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      detachMagnetic();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-[#171714] text-[#FFFDF9] min-h-[92svh] lg:min-h-[100svh] flex items-end overflow-hidden"
    >
      {/* Full-Bleed Edge-to-Edge Campaign Portrait */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          ref={bgRef}
          src="/images/hero-editorial.webp"
          alt="Luxury editorial hair portrait for ID Hair and Beauty in Townsville"
          className="hero-bg-img w-full h-full object-cover object-[62%_20%] sm:object-[60%_18%] lg:object-[72%_18%]"
          loading="eager"
          fetchPriority="high"
        />

        {/* Desktop Directional Scrim (preserves luminous portrait on right) */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(23,23,20,0.92) 0%, rgba(23,23,20,0.72) 38%, rgba(23,23,20,0.22) 68%, rgba(23,23,20,0.1) 100%)',
          }}
        />
        {/* Mobile & Tablet Bottom-Up Scrim */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(23,23,20,0.94) 0%, rgba(23,23,20,0.76) 38%, rgba(23,23,20,0.24) 72%, rgba(23,23,20,0.38) 100%)',
          }}
        />
      </div>

      {/* Campaign Typography Overlay */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="hero-fade text-[0.72rem] tracking-[0.26em] uppercase text-[#B39B83]">
              {SALON_INFO.address.city}, QLD · Formerly {SALON_INFO.formerName}
            </p>

            <h1 className="font-editorial text-[clamp(3.25rem,7.6vw,6.8rem)] leading-[0.92] tracking-[-0.025em] font-normal text-[#FFFDF9]">
              <span className="line-mask pb-[0.06em] -mb-[0.06em]">
                <span className="hero-line block">Beauty.</span>
              </span>
              <span className="line-mask pb-[0.06em] -mb-[0.06em]">
                <span className="hero-line block">Uniquely</span>
              </span>
              <span className="line-mask pb-[0.12em] -mb-[0.12em]">
                <span className="hero-line block italic font-light text-[#B39B83]">Yours.</span>
              </span>
            </h1>

            <p className="hero-fade text-[0.98rem] sm:text-[1.0625rem] leading-[1.65] text-[#F6F1E8]/85 max-w-[38ch]">
              Hair and beauty services designed to bring out your individual style.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-4 pt-1">
              <button
                ref={ctaRef}
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-3 bg-[#682C3B] text-[#FFFDF9] px-7 py-4 text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:bg-[#FFFDF9] hover:text-[#171714] transition-colors duration-300 cursor-pointer group"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 border border-[#F6F1E8]/40 text-[#FFFDF9] px-6 py-4 text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:bg-[#F6F1E8]/10 hover:border-[#F6F1E8] transition-colors duration-300"
              >
                <span>Explore Services</span>
              </a>
            </div>
          </div>

          {/* Restrained Trust & Scroll Indicator */}
          <div className="lg:col-span-5 flex items-end justify-between lg:justify-end gap-8 pt-4 lg:pr-14">
            <div className="hero-fade flex items-center gap-3">
              <span className="font-editorial text-2xl text-[#FFFDF9] leading-none">
                {SALON_INFO.rating.score}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#B39B83]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-[0.72rem] text-[#F6F1E8]/80 mt-0.5">
                  {SALON_INFO.rating.reviewCount} {SALON_INFO.rating.source}
                </p>
              </div>
            </div>

            <a
              href="#services"
              className="hero-fade inline-flex items-center gap-2.5 text-[0.68rem] tracking-[0.24em] uppercase text-[#B39B83] hover:text-[#FFFDF9] transition-colors"
            >
              <span className="w-[1px] h-6 bg-[#B39B83]/70 inline-block" aria-hidden="true" />
              <span>Scroll</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
