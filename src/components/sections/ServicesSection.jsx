import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/salon';

export default function ServicesSection({ onEnquireService }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="bg-[#F5F2EB] py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 border-b border-[#CEC0AC]">
          <div className="lg:col-span-5">
            <p className="text-[0.72rem] tracking-[0.22em] uppercase text-[#656D55] mb-3">
              Hair &amp; Beauty Menu
            </p>
            <h2 className="font-editorial text-[clamp(2.35rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.02em] font-normal text-[#242620]">
              The service <span className="italic font-light">edit.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-[0.975rem] leading-[1.7] text-[#43463C] max-w-xl">
              Six focused rituals spanning dimensional colour, natural curl shaping, effortless
              styling and calm skin care—each tailored around your texture, schedule and sense of
              self.
            </p>
          </div>
        </div>

        {/* Interactive Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 lg:pt-16 items-start">
          {/* Desktop Sticky Visual Showcase */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="space-y-4">
              <div className="editorial-image-wrap aspect-[4/5] relative bg-[#E2D9CB]">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="flex items-baseline justify-between pt-2 border-t border-[#CEC0AC]">
                <div>
                  <span className="text-[0.68rem] tracking-[0.22em] uppercase text-[#5F6256]">
                    {activeService.number} — Featured treatment
                  </span>
                  <p className="font-editorial text-2xl text-[#242620] mt-0.5">
                    {activeService.name}
                  </p>
                </div>
                <span className="text-xs text-[#656D55] font-medium">{activeService.focus}</span>
              </div>
            </div>
          </div>

          {/* Numbered Typography-Led Service List */}
          <div className="lg:col-span-7 divide-y divide-[#CEC0AC]">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`group py-7 sm:py-8 transition-colors duration-300 ${
                    isActive ? 'lg:pl-4' : ''
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                    {/* Mobile / Tablet Inline Visual */}
                    <div className="sm:col-span-4 lg:hidden">
                      <div className="editorial-image-wrap aspect-[4/3] sm:aspect-[4/5]">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover object-[50%_22%]"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-8 lg:col-span-12 space-y-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          className="text-left flex items-baseline gap-4 sm:gap-6 cursor-pointer focus-visible:outline-[#656D55]"
                        >
                          <span
                            className={`text-xs tracking-[0.2em] font-medium transition-colors ${
                              isActive ? 'text-[#656D55]' : 'text-[#5F6256]'
                            }`}
                          >
                            {service.number}
                          </span>
                          <h3
                            className={`font-editorial text-[clamp(1.75rem,3vw,2.45rem)] leading-tight transition-colors ${
                              isActive
                                ? 'text-[#242620]'
                                : 'text-[#242620]/75 group-hover:text-[#242620]'
                            }`}
                          >
                            {service.name}
                          </h3>
                        </button>

                        <button
                          type="button"
                          onClick={() => onEnquireService(service.name)}
                          className="shrink-0 inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase font-medium text-[#242620] hover:text-[#656D55] transition-colors cursor-pointer py-1.5"
                          aria-label={`Enquire about ${service.name}`}
                        >
                          <span>Enquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="sm:pl-10 lg:pl-11 space-y-2.5">
                        <p className="text-xs tracking-[0.14em] uppercase text-[#656D55]">
                          {service.subtitle}
                        </p>
                        <p className="text-[0.9375rem] leading-[1.68] text-[#43463C] max-w-xl">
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
