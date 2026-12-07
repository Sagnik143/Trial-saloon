import { ArrowDownRight, ArrowUpRight, MapPin, Star } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';

export default function HeroSection({ onOpenEnquiry }) {
  return (
    <section
      id="home"
      className="relative bg-[#F5F2EB] pt-6 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 lg:py-4">
            <div className="space-y-6 sm:space-y-7">
              <div className="flex items-center gap-3 text-[0.72rem] tracking-[0.22em] uppercase text-[#5F6256]">
                <MapPin className="w-3.5 h-3.5 text-[#656D55] shrink-0" aria-hidden="true" />
                <span>{SALON_INFO.address.suburb} · {SALON_INFO.address.region}</span>
              </div>

              <h1 className="font-editorial text-[clamp(2.9rem,6.2vw,5.4rem)] leading-[0.95] tracking-[-0.025em] font-normal text-[#242620]">
                Hair that feels
                <br />
                <span className="italic font-light text-[#4E5541]">like you.</span>
              </h1>

              <p className="text-[1rem] sm:text-[1.0625rem] leading-[1.68] text-[#43463C] max-w-[38ch]">
                Thoughtful colour, effortless styling and beauty that feels personal.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry()}
                  className="inline-flex items-center gap-3 bg-[#242620] text-[#F5F2EB] px-7 py-4 text-[0.8125rem] font-medium tracking-[0.06em] uppercase hover:bg-[#4E5541] transition-colors duration-300 cursor-pointer group"
                >
                  <span>Enquire now</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href="#services"
                  className="editorial-link text-[0.875rem] font-medium text-[#242620] py-2 group"
                >
                  <span>Explore the service edit</span>
                  <ArrowDownRight className="w-4 h-4 text-[#656D55] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Integrated Trust & Salon Anchor */}
            <div className="pt-7 border-t border-[#CEC0AC] grid grid-cols-2 gap-6 max-w-md">
              <div>
                <div className="flex items-center gap-1.5 text-[#242620]">
                  <span className="font-editorial text-[1.65rem] leading-none font-medium">
                    {SALON_INFO.rating.score}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#656D55]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#5F6256] mt-1.5 tracking-[0.02em]">
                  {SALON_INFO.rating.reviewCount} {SALON_INFO.rating.source}
                </p>
              </div>

              <div className="border-l border-[#CEC0AC] pl-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#5F6256]">Studio</p>
                <p className="text-sm text-[#242620] font-medium mt-1 leading-snug">
                  {SALON_INFO.address.street}
                </p>
                <p className="text-xs text-[#5F6256] mt-0.5">{SALON_INFO.hours.confirmedNote}</p>
              </div>
            </div>
          </div>

          {/* Asymmetric Editorial Photography Composition */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              {/* Inset Texture Detail (Desktop overlap / tablet pair) */}
              <div className="hidden sm:block sm:col-span-4 lg:col-span-4 lg:-mr-10 lg:mb-10 relative z-10">
                <div className="bg-[#F5F2EB] p-2 sm:p-2.5 border border-[#CEC0AC]/60">
                  <div className="editorial-image-wrap aspect-[4/5]">
                    <img
                      src="/images/hero-detail.webp"
                      alt="Close-up of sunlit, healthy textured hair resting over natural linen"
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 flex items-center justify-between text-[0.68rem] tracking-[0.16em] uppercase text-[#5F6256]">
                    <span>{SALON_INFO.tagline}</span>
                    <span>01</span>
                  </div>
                </div>
              </div>

              {/* Primary Editorial Portrait */}
              <div className="col-span-12 sm:col-span-8 lg:col-span-8">
                <div className="editorial-image-wrap aspect-[4/5] sm:aspect-[3/4] max-h-[680px] w-full">
                  <img
                    src="/images/hero-editorial.webp"
                    alt="Editorial beauty portrait with luminous sun-kissed balayage waves in warm Townsville light"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F6256] lg:pr-16">
                  <span>Hairdressing &amp; Beauty · {SALON_INFO.name}</span>
                  <span className="italic font-editorial text-sm text-[#43463C]">
                    Formerly {SALON_INFO.formerName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
