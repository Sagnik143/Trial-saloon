import { INSPIRATION_GALLERY } from '../../data/salon';

export default function InspirationGallery() {
  const [colour, balayage, curly, bridal, blowout, detail] = INSPIRATION_GALLERY;

  return (
    <section
      id="our-work"
      className="bg-[#FAF8F4] py-20 sm:py-24 lg:py-32 border-b border-[#CEC0AC]/70"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 border-b border-[#CEC0AC]">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] tracking-[0.22em] uppercase text-[#656D55] mb-3">
              Visual Inspiration
            </p>
            <h2 className="font-editorial text-[clamp(2.35rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.02em] font-normal text-[#242620]">
              Texture, tone &amp; <span className="italic font-light">quiet movement.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end space-y-2">
            <p className="text-[0.95rem] leading-[1.68] text-[#43463C]">
              A curated lookbook of colour dimension, lived-in balayage, natural curls and modern
              occasion silhouettes.
            </p>
            <p className="text-xs tracking-[0.04em] text-[#5F6256]">
              Curated styling inspiration for this brand presentation.
            </p>
          </div>
        </div>

        {/* Magazine-Inspired Asymmetric Grid */}
        <div className="pt-12 sm:pt-14 space-y-10 lg:space-y-14">
          {/* Row 1: Tall left editorial + staggered right landscape & square pair */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start">
            <figure className="md:col-span-5 group">
              <div className="editorial-image-wrap aspect-[3/4]">
                <img
                  src={colour.image}
                  alt={colour.alt}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#CEC0AC]/70 pt-2.5">
                <span className="font-editorial text-xl text-[#242620]">{colour.title}</span>
                <span className="text-xs text-[#5F6256] text-right">{colour.caption}</span>
              </figcaption>
            </figure>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-8 md:pt-10">
              <figure className="sm:col-span-12 group">
                <div className="editorial-image-wrap aspect-[16/10]">
                  <img
                    src={balayage.image}
                    alt={balayage.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#CEC0AC]/70 pt-2.5">
                  <span className="font-editorial text-xl text-[#242620]">{balayage.title}</span>
                  <span className="text-xs text-[#5F6256] text-right">{balayage.caption}</span>
                </figcaption>
              </figure>

              <figure className="sm:col-span-7 sm:col-start-6 group">
                <div className="editorial-image-wrap aspect-square">
                  <img
                    src={curly.image}
                    alt={curly.alt}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#CEC0AC]/70 pt-2.5">
                  <span className="font-editorial text-xl text-[#242620]">{curly.title}</span>
                  <span className="text-xs text-[#5F6256] text-right">{curly.caption}</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Row 2: Staggered left texture & bridal detail paired with tall right blowout frame */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-8 order-2 md:order-1 items-start">
              <figure className="sm:col-span-6 group">
                <div className="editorial-image-wrap aspect-[4/5]">
                  <img
                    src={detail.image}
                    alt={detail.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#CEC0AC]/70 pt-2.5">
                  <span className="font-editorial text-xl text-[#242620]">{detail.title}</span>
                  <span className="text-xs text-[#5F6256] text-right">{detail.caption}</span>
                </figcaption>
              </figure>

              <figure className="sm:col-span-6 sm:mt-14 group">
                <div className="editorial-image-wrap aspect-[4/3]">
                  <img
                    src={bridal.image}
                    alt={bridal.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#CEC0AC]/70 pt-2.5">
                  <span className="font-editorial text-xl text-[#242620]">{bridal.title}</span>
                  <span className="text-xs text-[#5F6256] text-right">{bridal.caption}</span>
                </figcaption>
              </figure>
            </div>

            <figure className="md:col-span-5 order-1 md:order-2 group">
              <div className="editorial-image-wrap aspect-[3/4]">
                <img
                  src={blowout.image}
                  alt={blowout.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#CEC0AC]/70 pt-2.5">
                <span className="font-editorial text-xl text-[#242620]">{blowout.title}</span>
                <span className="text-xs text-[#5F6256] text-right">{blowout.caption}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
