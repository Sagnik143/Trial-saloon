import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/motion';

export default function SignatureMomentSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.moment-line', {
        yPercent: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (!imageRef.current) return;
        gsap.fromTo(
          imageRef.current,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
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
      aria-label="Confidence looks good on you editorial feature"
      className="relative bg-[#171714] text-[#FFFDF9] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Full-Width Atmospheric Hair Texture Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          ref={imageRef}
          src="/images/hero-detail.webp"
          alt="Sunlit hair texture detail in warm golden light"
          className="w-full h-full object-cover object-center opacity-45"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(23,23,20,0.72) 0%, rgba(23,23,20,0.45) 50%, rgba(23,23,20,0.82) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl space-y-6">
          <p className="text-[0.72rem] tracking-[0.28em] uppercase text-[#B39B83]">
            Identity in Motion
          </p>
          <h2 className="font-editorial text-[clamp(2.85rem,6.6vw,6rem)] leading-[0.95] tracking-[-0.025em] font-normal">
            <span className="line-mask">
              <span className="moment-line block">Confidence looks</span>
            </span>
            <span className="line-mask">
              <span className="moment-line block">
                good on <span className="italic font-light text-[#B39B83]">you.</span>
              </span>
            </span>
          </h2>
          <p className="text-[0.98rem] sm:text-[1.0625rem] leading-[1.7] text-[#F6F1E8]/85 max-w-md">
            Thoughtful colour, natural movement and a finish that feels unmistakably yours.
          </p>
        </div>
      </div>
    </section>
  );
}
