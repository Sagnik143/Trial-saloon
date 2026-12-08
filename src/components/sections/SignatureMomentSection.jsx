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
        duration: 0.78,
        stagger: 0.1,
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
          { scale: 1.1, yPercent: -5 },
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
      className="relative bg-[#3E1721] text-[#FFFDF9] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Full-Width Atmospheric Hair Texture Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          ref={imageRef}
          src="/images/hero-detail.webp"
          alt="Sunlit hair texture detail in warm golden light"
          className="w-full h-full object-cover object-center opacity-55"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(62,23,33,0.92) 0%, rgba(62,23,33,0.68) 48%, rgba(23,23,20,0.38) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-6">
          <h2 className="font-editorial text-[clamp(2.9rem,6.6vw,6rem)] leading-[0.95] tracking-[-0.025em] font-normal">
            <span className="line-mask pb-[0.06em] -mb-[0.06em]">
              <span className="moment-line block">Confidence</span>
            </span>
            <span className="line-mask pb-[0.06em] -mb-[0.06em]">
              <span className="moment-line block">Looks Good</span>
            </span>
            <span className="line-mask pb-[0.12em] -mb-[0.12em]">
              <span className="moment-line block italic font-light text-[#DFD5C9]">On You.</span>
            </span>
          </h2>
          <div className="w-16 h-[1px] bg-[#DFD5C9]/60" aria-hidden="true" />
          <p className="text-[0.98rem] sm:text-[1.0625rem] leading-[1.7] text-[#F6F1E8]/85 max-w-md">
            Thoughtful colour, natural movement and a finish shaped to wear effortlessly.
          </p>
        </div>
      </div>
    </section>
  );
}
