import { ArrowUpRight, Star } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-[#682C3B] text-[#FFFDF9] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[0.72rem] tracking-[0.24em] uppercase text-[#DFD5C9]">
              Client Trust
            </p>
            <div className="flex items-baseline gap-4">
              <span className="font-editorial text-[clamp(4rem,8vw,6.8rem)] leading-none font-normal text-[#FFFDF9]">
                {SALON_INFO.rating.score}
              </span>
              <span className="font-editorial text-2xl sm:text-3xl text-[#DFD5C9]">
                / {SALON_INFO.rating.scale}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#DFD5C9]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-6 lg:border-l lg:border-[#FFFDF9]/20 lg:pl-12">
            <h2 className="font-editorial text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.08] tracking-[-0.02em] font-normal">
              Rated {SALON_INFO.rating.score} stars across {SALON_INFO.rating.reviewCount}{' '}
              <span className="italic font-light text-[#DFD5C9]">
                {SALON_INFO.rating.source}.
              </span>
            </h2>
            <p className="text-[0.975rem] leading-[1.7] text-[#F6F1E8]/85 max-w-lg">
              Consistent feedback from clients across Townsville for {SALON_INFO.name} (formerly{' '}
              {SALON_INFO.formerName}) in Railway Estate.
            </p>
            <div>
              <a
                href={SALON_INFO.rating.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs tracking-[0.14em] uppercase font-medium text-[#FFFDF9] py-1"
              >
                <span>View on Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
