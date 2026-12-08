import { useEffect, useRef } from 'react';
import { SALON_INFO } from '../../data/salon';
import { gsap, prefersReducedMotion } from '../../utils/motion';

export default function EditorialIntroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.intro-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#F6F1E8] text-[#171714] py-20 sm:py-24 lg:py-32 border-b border-[#B39B83]/35"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="intro-reveal text-[0.72rem] tracking-[0.24em] uppercase text-[#682C3B] font-medium">
              {SALON_INFO.name} · {SALON_INFO.address.city}
            </p>
            <h2 className="intro-reveal font-editorial text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.025em] font-normal">
              More than a style.
              <br />
              <span className="italic font-light text-[#682C3B]">A little more you.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[#B39B83]/45 lg:pl-10">
            <p className="intro-reveal text-[1rem] leading-[1.75] text-[#2F2D28]">
              Located on Railway Avenue in Townsville, {SALON_INFO.name}—formerly known as{' '}
              {SALON_INFO.formerName}—brings calm, attentive hairdressing and beauty care together
              under one roof.
            </p>
            <p className="intro-reveal text-[0.95rem] leading-[1.72] text-[#55524B]">
              From sun-lit balayage and curl-conscious cutting to bridal hair and gentle body
              waxing, every appointment is paced around clear advice and a finish that grows out
              well.
            </p>

            <div className="intro-reveal pt-4 border-t border-[#B39B83]/40 flex flex-wrap items-center justify-between gap-4 text-xs text-[#55524B]">
              <span>{SALON_INFO.address.full}</span>
              <span className="font-medium text-[#171714]">{SALON_INFO.hours.confirmedNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
