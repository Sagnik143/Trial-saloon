import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { INSPIRATION_GALLERY } from '../../data/salon';
import { gsap, prefersReducedMotion } from '../../utils/motion';

export default function InspirationGallery() {
  const sectionRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [colour, balayage, curly, blowout, bridal, detail] = INSPIRATION_GALLERY;

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.lookbook-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % INSPIRATION_GALLERY.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + INSPIRATION_GALLERY.length) % INSPIRATION_GALLERY.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? INSPIRATION_GALLERY[lightboxIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="bg-[#F6F1E8] text-[#171714] py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Mobile Touch-Friendly Horizontal Swipe Gallery */}
        <div className="md:hidden space-y-6">
          <div className="space-y-2">
            <p className="text-[0.72rem] tracking-[0.26em] uppercase text-[#682C3B] font-medium">
              STYLING INSPIRATION
            </p>
            <h2 className="font-editorial text-[2.45rem] leading-[1.0] tracking-[-0.025em] font-normal">
              The <span className="italic font-light text-[#682C3B]">Lookbook</span>
            </h2>
            <p className="text-xs text-[#55524B]">
              Styling inspiration only, not verified salon client work.
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-2">
            {INSPIRATION_GALLERY.map((item, idx) => (
              <figure key={item.id} className="shrink-0 w-[76vw] snap-start group">
                <div className="editorial-image-wrap relative aspect-[3/4]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover object-[50%_24%]"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="absolute bottom-3 right-3 w-10 h-10 bg-[#171714]/85 text-[#FFFDF9] inline-flex items-center justify-center cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
                <figcaption className="mt-2.5 pt-2 border-t border-[#B39B83]/45 flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-lg text-[#171714]">{item.title}</span>
                  <span className="text-xs text-[#55524B]">0{idx + 1}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Desktop Asymmetric Magazine Lookbook Composition */}
        <div className="hidden md:grid md:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* Left Column: Title + Dominant Balayage Portrait */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <div className="lookbook-reveal space-y-2.5">
              <p className="text-[0.72rem] tracking-[0.26em] uppercase text-[#682C3B] font-medium">
                STYLING INSPIRATION
              </p>
              <h2 className="font-editorial text-[clamp(2.6rem,4.5vw,3.9rem)] leading-[0.98] tracking-[-0.025em] font-normal">
                The <span className="italic font-light text-[#682C3B]">Lookbook</span>
              </h2>
              <p className="text-xs text-[#55524B] max-w-xs leading-relaxed">
                Curated colour, curls, blowouts and bridal styling inspiration—not verified salon
                client work.
              </p>
            </div>

            <figure className="lookbook-reveal group relative">
              <div className="editorial-image-wrap aspect-[4/5] relative">
                <img
                  src={balayage.image}
                  alt={balayage.alt}
                  className="w-full h-full object-cover object-[50%_22%]"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  aria-label={`Inspect ${balayage.title}`}
                  className="absolute bottom-4 right-4 w-11 h-11 bg-[#FFFDF9] text-[#171714] inline-flex items-center justify-center hover:bg-[#682C3B] hover:text-[#FFFDF9] transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="mt-3 pt-2 border-t border-[#B39B83]/45 flex items-baseline justify-between gap-4">
                <span className="font-editorial text-xl text-[#171714]">{balayage.title}</span>
                <span className="text-xs text-[#55524B]">{balayage.caption}</span>
              </figcaption>
            </figure>
          </div>

          {/* Middle Column: Stacked Curly + Bridal + Colour Spread */}
          <div className="md:col-span-4 flex flex-col justify-between gap-7">
            <figure className="lookbook-reveal group">
              <div className="editorial-image-wrap aspect-[4/3] relative">
                <img
                  src={curly.image}
                  alt={curly.alt}
                  className="w-full h-full object-cover object-[50%_20%]"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(2)}
                  aria-label={`Inspect ${curly.title}`}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-[#171714]/80 text-[#FFFDF9] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer hover:bg-[#682C3B]"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="font-editorial text-lg text-[#171714]">{curly.title}</span>
                <span className="text-xs text-[#55524B]">03</span>
              </figcaption>
            </figure>

            <figure className="lookbook-reveal group">
              <div className="editorial-image-wrap aspect-[4/3] relative">
                <img
                  src={bridal.image}
                  alt={bridal.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(4)}
                  aria-label={`Inspect ${bridal.title}`}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-[#171714]/80 text-[#FFFDF9] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer hover:bg-[#682C3B]"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="font-editorial text-lg text-[#171714]">{bridal.title}</span>
                <span className="text-xs text-[#55524B]">05</span>
              </figcaption>
            </figure>

            <div className="lookbook-reveal pt-3 border-t border-[#B39B83]/45 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="editorial-link text-xs tracking-[0.14em] uppercase font-medium text-[#171714] hover:text-[#682C3B] cursor-pointer"
              >
                <span>View all {INSPIRATION_GALLERY.length} looks</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs text-[#55524B]">01 — 06</span>
            </div>
          </div>

          {/* Right Column: Tall Colour & Texture Plate */}
          <div className="md:col-span-3 flex flex-col justify-between gap-7 md:pt-10">
            <figure className="lookbook-reveal group">
              <div className="editorial-image-wrap aspect-[3/4] relative">
                <img
                  src={detail.image}
                  alt={detail.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(5)}
                  aria-label={`Inspect ${detail.title}`}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-[#FFFDF9] text-[#171714] inline-flex items-center justify-center hover:bg-[#682C3B] hover:text-[#FFFDF9] transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="font-editorial text-lg text-[#171714]">{detail.title}</span>
                <span className="text-xs text-[#55524B]">06</span>
              </figcaption>
            </figure>

            <figure className="lookbook-reveal group">
              <div className="editorial-image-wrap aspect-square relative">
                <img
                  src={blowout.image}
                  alt={blowout.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(3)}
                  aria-label={`Inspect ${blowout.title}`}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-[#171714]/80 text-[#FFFDF9] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer hover:bg-[#682C3B]"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="font-editorial text-lg text-[#171714]">{blowout.title}</span>
                <span className="text-xs text-[#55524B]">04</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Lightbox Modal (browses all 6 including dimensional colour) */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#171714]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative max-w-4xl w-full flex flex-col items-center animate-modal-enter">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="self-end mb-3 w-11 h-11 border border-[#F6F1E8]/30 text-[#F6F1E8] inline-flex items-center justify-center hover:bg-[#682C3B] hover:border-[#682C3B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[72vh] w-auto overflow-hidden bg-[#22211D]">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="w-full max-w-2xl mt-4 flex items-center justify-between gap-4 text-[#F6F1E8]">
              <div>
                <p className="font-editorial text-2xl">{activePhoto.title}</p>
                <p className="text-xs text-[#B39B83] mt-0.5">
                  {activePhoto.caption} · Styling inspiration (0{lightboxIndex + 1} / 0
                  {INSPIRATION_GALLERY.length})
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + INSPIRATION_GALLERY.length) %
                        INSPIRATION_GALLERY.length
                    )
                  }
                  aria-label="Previous image"
                  className="w-10 h-10 border border-[#F6F1E8]/30 inline-flex items-center justify-center hover:bg-[#682C3B] hover:border-[#682C3B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % INSPIRATION_GALLERY.length)
                  }
                  aria-label="Next image"
                  className="w-10 h-10 border border-[#F6F1E8]/30 inline-flex items-center justify-center hover:bg-[#682C3B] hover:border-[#682C3B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
