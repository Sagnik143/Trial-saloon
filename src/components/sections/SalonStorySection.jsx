import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';
import { gsap, prefersReducedMotion } from '../../utils/motion';

export default function SalonStorySection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (!imageRef.current) return;
        gsap.fromTo(
          imageRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#171714] text-[#F6F1E8] py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Salon Atmosphere Photograph */}
          <div className="lg:col-span-5">
            <div className="editorial-image-wrap aspect-[4/5] bg-[#22211D]">
              <img
                ref={imageRef}
                src="/images/story-atelier.webp"
                alt="Boutique salon styling chair in calm studio lighting"
                className="w-full h-full object-cover scale-105"
                loading="lazy"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#B39B83]">
              <span>{SALON_INFO.name}</span>
              <span>Railway Estate, Townsville</span>
            </div>
          </div>

          {/* Human-Focused Local Story */}
          <div className="lg:col-span-6 lg:col-start-7 space-y-7">
            <div className="space-y-4">
              <p className="story-reveal text-[0.72rem] tracking-[0.24em] uppercase text-[#B39B83]">
                Local Studio
              </p>
              <h2 className="story-reveal font-editorial text-[clamp(2.4rem,4.6vw,3.95rem)] leading-[1.02] tracking-[-0.02em] font-normal text-[#FFFDF9]">
                Personal care in{' '}
                <span className="italic font-light text-[#B39B83]">Railway Estate.</span>
              </h2>
            </div>

            <div className="story-reveal space-y-5 text-[1rem] leading-[1.78] text-[#F6F1E8]/82 max-w-xl">
              <p>
                {SALON_INFO.name}—formerly known locally as {SALON_INFO.formerName}—is a welcoming
                Townsville salon built around thoughtful consultation and individual style.
              </p>
              <p>
                Whether you are visiting for a subtle balayage refresh, curly hair shaping, bridal
                styling or body waxing, appointments are kept calm, personal and unhurried.
              </p>
            </div>

            <div className="story-reveal pt-5 border-t border-[#F6F1E8]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#B39B83]">
                  Formerly
                </p>
                <p className="text-sm text-[#F6F1E8]/90 mt-1.5 leading-relaxed">
                  Known in the neighbourhood as {SALON_INFO.formerName}, now {SALON_INFO.name}.
                </p>
              </div>
              <div>
                <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#B39B83]">
                  Location
                </p>
                <p className="text-sm text-[#F6F1E8]/90 mt-1.5 leading-relaxed">
                  {SALON_INFO.address.full}
                </p>
              </div>
            </div>

            <div className="story-reveal pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-3 border border-[#B39B83]/60 text-[#F6F1E8] px-7 py-4 text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:bg-[#682C3B] hover:border-[#682C3B] hover:text-[#FFFDF9] transition-colors duration-300 cursor-pointer group"
              >
                <span>Enquire about an appointment</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
