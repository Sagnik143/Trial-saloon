import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/salon';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../../utils/motion';

export default function ServicesSection({ onEnquireService }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const activeService = SERVICES[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        itemRefs.current.forEach((el, index) => {
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 52%',
            end: 'bottom 48%',
            onEnter: () => setActiveIndex(index),
            onEnterBack: () => setActiveIndex(index),
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="bg-[#FFFDF9] text-[#171714] py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 border-b border-[#B39B83]/45">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] tracking-[0.24em] uppercase text-[#682C3B] font-medium mb-3">
              Services
            </p>
            <h2 className="font-editorial text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.0] tracking-[-0.025em] font-normal">
              The service <span className="italic font-light text-[#682C3B]">edit.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end gap-3">
            <p className="text-[0.975rem] leading-[1.7] text-[#55524B]">
              Six core hair and beauty services tailored to your natural texture, colour goals and
              day-to-day routine.
            </p>
            {/* Visible index indicator of available services */}
            <div className="flex flex-wrap items-center gap-2 pt-1" aria-label="Service index">
              {SERVICES.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    itemRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`text-[0.7rem] tracking-[0.16em] px-2.5 py-1 border transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#682C3B] text-[#FFFDF9] border-[#682C3B]'
                      : 'border-[#B39B83]/45 text-[#55524B] hover:border-[#171714] hover:text-[#171714]'
                  }`}
                >
                  {svc.number}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll-Driven Sticky Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 lg:pt-16 items-start">
          {/* Desktop Sticky Visual Panel */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="space-y-4">
              <div className="editorial-image-wrap aspect-[4/5] relative bg-[#E8E0D5]">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#B39B83]/50">
                <div>
                  <span className="text-[0.68rem] tracking-[0.22em] uppercase text-[#682C3B] font-medium">
                    {activeService.number} / 0{SERVICES.length} — {activeService.focus}
                  </span>
                  <p className="font-editorial text-[1.75rem] leading-tight text-[#171714] mt-0.5">
                    {activeService.name}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireService(activeService.name)}
                  className="inline-flex items-center gap-2 bg-[#171714] text-[#F6F1E8] px-4 py-2.5 text-[0.72rem] tracking-[0.1em] uppercase font-medium hover:bg-[#682C3B] transition-colors cursor-pointer shrink-0"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Scrolling Service Sequence */}
          <div className="lg:col-span-7 divide-y divide-[#B39B83]/40">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={service.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`group py-8 sm:py-10 transition-all duration-300 ${
                    isActive ? 'lg:pl-5 lg:border-l-2 lg:border-l-[#682C3B]' : 'lg:pl-5 lg:border-l-2 lg:border-l-transparent'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                    {/* Mobile & Tablet Inline Visual */}
                    <div className="sm:col-span-5 lg:hidden">
                      <div className="editorial-image-wrap aspect-[4/3] sm:aspect-[4/5]">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover object-[50%_22%]"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-7 lg:col-span-12 space-y-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          className="text-left flex items-baseline gap-4 sm:gap-5 cursor-pointer"
                        >
                          <span
                            className={`text-xs tracking-[0.2em] font-medium transition-colors ${
                              isActive ? 'text-[#682C3B]' : 'text-[#55524B]'
                            }`}
                          >
                            {service.number}
                          </span>
                          <h3
                            className={`font-editorial text-[clamp(1.85rem,3.2vw,2.6rem)] leading-tight transition-colors ${
                              isActive
                                ? 'text-[#171714]'
                                : 'text-[#171714]/75 group-hover:text-[#171714]'
                            }`}
                          >
                            {service.name}
                          </h3>
                        </button>

                        <button
                          type="button"
                          onClick={() => onEnquireService(service.name)}
                          className="shrink-0 inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase font-medium text-[#171714] hover:text-[#682C3B] transition-colors cursor-pointer py-1.5"
                          aria-label={`Enquire about ${service.name}`}
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="sm:pl-9 lg:pl-10 space-y-2.5">
                        <p className="text-xs tracking-[0.14em] uppercase text-[#682C3B]">
                          {service.subtitle}
                        </p>
                        <p className="text-[0.95rem] leading-[1.7] text-[#55524B] max-w-xl">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
