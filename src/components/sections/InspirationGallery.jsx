import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { INSPIRATION_GALLERY } from '../../data/salon';
import { gsap, prefersReducedMotion } from '../../utils/motion';

export default function InspirationGallery() {
  const sectionRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [colour, balayage, curly, blowout, bridal, detail] = INSPIRATION_GALLERY;

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.lookbook-card', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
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

  const renderFigure = (item, idx, aspectClass, extraClass = '') => (
    <figure key={item.id} className={`lookbook-card group ${extraClass}`}>
      <div className={`editorial-image-wrap relative ${aspectClass}`}>
        <img
          src={item.image}
          alt={item.alt}
          className="w-full h-full object-cover object-[50%_24%]"
          loading="lazy"
        />
        <button
          type="button"
          onClick={() => setLightboxIndex(idx)}
          aria-label={`Inspect ${item.title}`}
          className="absolute bottom-3 right-3 w-10 h-10 bg-[#171714]/80 text-[#F6F1E8] inline-flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer hover:bg-[#682C3B]"
        >
          <Expand className="w-4 h-4" />
        </button>
      </div>
      <figcaption className="mt-3 pt-2.5 border-t border-[#B39B83]/45 flex items-baseline justify-between gap-4">
        <span className="font-editorial text-xl text-[#171714]">{item.title}</span>
        <span className="text-xs text-[#55524B] text-right">{item.caption}</span>
      </figcaption>
    </figure>
  );

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="bg-[#FFFDF9] text-[#171714] py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 border-b border-[#B39B83]/45 items-end">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] tracking-[0.24em] uppercase text-[#682C3B] font-medium mb-3">
              Editorial Lookbook
            </p>
            <h2 className="font-editorial text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.0] tracking-[-0.025em] font-normal">
              Texture, tone &amp; <span className="italic font-light text-[#682C3B]">detail.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 space-y-1.5">
            <p className="text-[0.95rem] leading-[1.68] text-[#2F2D28]">
              A curated collection of dimensional colour, balayage, natural curls, polished
              blowouts and bridal hair.
            </p>
            <p className="text-xs text-[#55524B]">
              Styling inspiration only, not verified salon client work.
            </p>
          </div>
        </div>

        {/* Asymmetric Magazine Lookbook */}
        <div className="pt-12 sm:pt-16 space-y-12 lg:space-y-16">
          {/* Spread 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            {renderFigure(colour, 0, 'aspect-[3/4]', 'md:col-span-5')}

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-8 md:pt-12">
              {renderFigure(balayage, 1, 'aspect-[16/10]', 'sm:col-span-12')}
              {renderFigure(curly, 2, 'aspect-square', 'sm:col-span-7 sm:col-start-6')}
            </div>
          </div>

          {/* Spread 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-8 order-2 md:order-1 items-start">
              {renderFigure(detail, 5, 'aspect-[4/5]', 'sm:col-span-6')}
              {renderFigure(bridal, 4, 'aspect-[4/3]', 'sm:col-span-6 sm:mt-14')}
            </div>

            {renderFigure(blowout, 3, 'aspect-[3/4]', 'md:col-span-5 order-1 md:order-2')}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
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
                  {activePhoto.caption} · Styling inspiration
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
