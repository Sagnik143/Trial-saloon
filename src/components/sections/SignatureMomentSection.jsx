import { useEffect, useRef } from 'react';
import { SERVICES } from '../../data/salon';
import { gsap, prefersReducedMotion } from '../../utils/motion';

export default function SignatureMomentSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.moment-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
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
      mm.add('(min-width: 768px)', () => {
        if (!trackRef.current) return;
        gsap.fromTo(
          trackRef.current,
          { xPercent: 4 },
          {
            xPercent: -12,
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
      aria-label="Identity in Motion editorial interlude"
      className="bg-[#171714] text-[#F6F1E8] py-20 sm:py-24 lg:py-28 overflow-hidden border-y border-[#B39B83]/20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 sm:pb-16 border-b border-[#F6F1E8]/12">
          <div className="lg:col-span-8">
            <p className="moment-reveal text-[0.7rem] tracking-[0.28em] uppercase text-[#B39B83] mb-4">
              Identity in Motion
            </p>
            <h2 className="moment-reveal font-editorial text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.94] tracking-[-0.025em] font-normal text-[#FFFDF9]">
              Colour, texture and{' '}
              <span className="italic font-light text-[#B39B83]">natural movement.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="moment-reveal text-sm text-[#F6F1E8]/75 leading-relaxed max-w-xs lg:ml-auto">
              Shaped to suit your features and wear comfortably long after you leave the chair.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll-linked kinetic typographic ribbon */}
      <div className="pt-10 sm:pt-12 overflow-hidden" aria-hidden="true">
        <div
          ref={trackRef}
          className="flex items-center gap-8 sm:gap-12 whitespace-nowrap px-5 sm:px-12 will-change-transform"
        >
          {[...SERVICES, ...SERVICES].map((item, idx) => (
            <span
              key={`${item.id}-${idx}`}
              className="inline-flex items-center gap-8 sm:gap-12"
            >
              <span className="font-editorial italic text-[clamp(1.75rem,3.4vw,3rem)] text-[#F6F1E8]/85 tracking-[-0.01em]">
                {item.name}
              </span>
              <span className="w-8 h-[1px] bg-[#682C3B]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
