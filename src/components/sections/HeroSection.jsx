import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Star } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';
import { gsap, prefersReducedMotion } from '../../utils/motion';

export default function HeroSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-image-frame',
        { scale: 1.06 },
        { scale: 1, duration: 1.15 },
        0
      )
        .from(
          '.hero-line',
          { yPercent: 105, opacity: 0, duration: 0.72, stagger: 0.1 },
          0.16
        )
        .from(
          '.hero-fade',
          { y: 16, opacity: 0, duration: 0.62, stagger: 0.08 },
          0.42
        );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (!portraitRef.current || !sectionRef.current) return;
        gsap.to(portraitRef.current, {
          yPercent: 8,
          scale: 1.04,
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

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-[#171714] text-[#F6F1E8] min-h-[92svh] lg:min-h-[96svh] flex flex-col justify-end overflow-hidden pt-20 lg:pt-24"
    >
      {/* Desktop Full-Bleed Asymmetric Portrait */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[62%] overflow-hidden pointer-events-none">
        <img
          ref={portraitRef}
          src="/images/hero-editorial.webp"
          alt="Editorial hair portrait in warm neutral tones for ID Hair and Beauty"
          className="hero-image-frame w-full h-full object-cover object-[50%_22%]"
          loading="eager"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #171714 0%, rgba(23,23,20,0.84) 24%, rgba(23,23,20,0.28) 60%, rgba(23,23,20,0.18) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background: 'linear-gradient(to top, rgba(23,23,20,0.85), transparent)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 lg:pb-16 pt-6 lg:pt-12">
        {/* Mobile Editorial Portrait */}
        <div className="lg:hidden mb-7 relative">
          <div className="aspect-[4/5] max-h-[46svh] w-full overflow-hidden bg-[#24231F]">
            <img
              src="/images/hero-editorial.webp"
              alt="Editorial hair portrait in warm neutral tones for ID Hair and Beauty"
              className="hero-image-frame w-full h-full object-cover object-[50%_20%]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Primary Editorial Typography & Actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div className="hero-fade flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] tracking-[0.22em] uppercase text-[#B39B83]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B39B83]" aria-hidden="true" />
                <span>{SALON_INFO.address.suburb} · {SALON_INFO.address.region}</span>
              </span>
              <span className="hidden sm:inline text-[#B39B83]/40">|</span>
              <span className="text-[#F6F1E8]/80">Formerly {SALON_INFO.formerName}</span>
            </div>

            <h1 className="font-editorial text-[clamp(2.85rem,6.8vw,6.15rem)] leading-[0.94] tracking-[-0.025em] font-normal text-[#FFFDF9]">
              <span className="line-mask">
                <span className="hero-line block">Beautifully,</span>
              </span>
              <span className="line-mask">
                <span className="hero-line block">unapologetically</span>
              </span>
              <span className="line-mask">
                <span className="hero-line block italic font-light text-[#B39B83]">you.</span>
              </span>
            </h1>

            <p className="hero-fade text-[0.98rem] sm:text-[1.0625rem] leading-[1.68] text-[#F6F1E8]/85 max-w-[40ch]">
              Thoughtful colour, natural curls and effortless styling—tailored around how you wear
              your hair every day.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-4 sm:gap-7 pt-1">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-3 bg-[#682C3B] text-[#FFFDF9] px-7 py-4 text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:bg-[#FFFDF9] hover:text-[#171714] transition-colors duration-300 cursor-pointer group"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#services"
                className="editorial-link text-[0.85rem] font-medium tracking-[0.04em] text-[#F6F1E8] py-2"
              >
                <span>Explore services</span>
              </a>
            </div>
          </div>

          {/* Right Inset Detail Plate + Trust + Scroll Discovery */}
          <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-6">
            <div className="hero-fade hidden lg:block w-52 bg-[#1F1E1A] border border-[#B39B83]/30 p-2">
              <div className="editorial-image-wrap aspect-[4/5]">
                <img
                  src="/images/hero-detail.webp"
                  alt="Close-up of healthy sunlit hair strands"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="pt-2 px-1 flex items-center justify-between text-[0.65rem] tracking-[0.18em] uppercase text-[#B39B83]">
                <span>{SALON_INFO.tagline}</span>
                <span>01</span>
              </div>
            </div>

            <div className="hero-fade w-full lg:w-auto flex items-center justify-between lg:justify-end gap-8 pt-5 border-t border-[#F6F1E8]/15">
              <div className="flex items-center gap-3">
                <span className="font-editorial text-2xl text-[#FFFDF9] leading-none">
                  {SALON_INFO.rating.score}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-[#B39B83]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-[0.72rem] text-[#F6F1E8]/75 mt-0.5">
                    {SALON_INFO.rating.reviewCount} {SALON_INFO.rating.source}
                  </p>
                </div>
              </div>

              <a
                href="#about"
                className="inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase text-[#B39B83] hover:text-[#FFFDF9] transition-colors lg:pr-14"
              >
                <span>Scroll</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
