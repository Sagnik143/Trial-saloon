import { SALON_INFO } from '../../data/salon';

export default function TrustStrip() {
  return (
    <section
      aria-label="Salon credentials and location"
      className="bg-[#FAF8F4] border-y border-[#CEC0AC]/80"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-7">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-center">
          <div className="flex items-baseline justify-between sm:justify-start sm:gap-4">
            <span className="text-[0.68rem] tracking-[0.22em] uppercase text-[#5F6256]">
              Client trust
            </span>
            <p className="text-sm text-[#242620] font-medium">
              {SALON_INFO.rating.score} / {SALON_INFO.rating.scale} rating ·{' '}
              {SALON_INFO.rating.reviewCount} {SALON_INFO.rating.source}
            </p>
          </div>

          <div className="flex items-baseline justify-between sm:justify-center sm:gap-4 sm:border-x sm:border-[#CEC0AC]/70 sm:px-6">
            <span className="text-[0.68rem] tracking-[0.22em] uppercase text-[#5F6256]">
              Location
            </span>
            <p className="text-sm text-[#242620]">
              {SALON_INFO.address.short}, {SALON_INFO.address.city}
            </p>
          </div>

          <div className="flex items-baseline justify-between sm:justify-end sm:gap-4">
            <span className="text-[0.68rem] tracking-[0.22em] uppercase text-[#5F6256]">
              Wednesday
            </span>
            <p className="text-sm text-[#242620]">Opens at {SALON_INFO.hours.wednesdayOpen}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
