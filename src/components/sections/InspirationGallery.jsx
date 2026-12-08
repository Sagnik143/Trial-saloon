import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { INSPIRATION_GALLERY } from '../../data/salon';

const FRAME_CLASSES = [
  'w-[78vw] sm:w-[46vw] lg:w-[31vw] max-w-[440px] aspect-[3/4]',
  'w-[84vw] sm:w-[56vw] lg:w-[40vw] max-w-[560px] aspect-[4/3] lg:mt-12',
  'w-[76vw] sm:w-[44vw] lg:w-[28vw] max-w-[400px] aspect-square',
  'w-[78vw] sm:w-[46vw] lg:w-[31vw] max-w-[440px] aspect-[3/4] lg:mt-8',
  'w-[82vw] sm:w-[52vw] lg:w-[36vw] max-w-[520px] aspect-[4/3]',
  'w-[78vw] sm:w-[44vw] lg:w-[29vw] max-w-[420px] aspect-[4/5] lg:mt-10',
];

export default function InspirationGallery() {
  const trackRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(300, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % INSPIRATION_GALLERY.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + INSPIRATION_GALLERY.length) % INSPIRATION_GALLERY.length);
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
      id="gallery"
      className="bg-[#F6F1E8] text-[#171714] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 sm:pb-14 border-b border-[#B39B83]/45 items-end">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] tracking-[0.24em] uppercase text-[#682C3B] font-medium mb-3">
              Gallery
            </p>
            <h2 className="font-editorial text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.0] tracking-[-0.025em] font-normal">
              Texture, tone &amp; <span className="italic font-light text-[#682C3B]">detail.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-sm">
              <p className="text-[0.95rem] leading-[1.65] text-[#2F2D28]">
                A curated lookbook of colour, balayage, natural curls, blowouts and bridal styling.
              </p>
              <p className="text-xs text-[#55524B]">
                Styling inspiration only, not verified salon client work.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll gallery left"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#B39B83] text-[#171714] hover:bg-[#171714] hover:text-[#F6F1E8] hover:border-[#171714] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll gallery right"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#B39B83] text-[#171714] hover:bg-[#171714] hover:text-[#F6F1E8] hover:border-[#171714] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Editorial Track (Native Scroll + Snap, Zero Scroll Trapping) */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Styling inspiration gallery"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') scrollTrack(1);
          if (e.key === 'ArrowLeft') scrollTrack(-1);
        }}
        className="mt-10 sm:mt-12 flex gap-5 sm:gap-7 lg:gap-9 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 sm:px-8 lg:px-12 pb-4 items-start focus-visible:outline-[#682C3B]"
      >
        {INSPIRATION_GALLERY.map((item, idx) => (
          <figure
            key={item.id}
            className="shrink-0 snap-start group"
          >
            <div className={`editorial-image-wrap relative ${FRAME_CLASSES[idx]}`}>
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className="absolute bottom-3 right-3 w-10 h-10 bg-[#171714]/80 text-[#F6F1E8] inline-flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer hover:bg-[#682C3B]"
              >
                <Expand className="w-4 h-4" />
              </button>
            </div>
            <figcaption className="mt-3 pt-2.5 border-t border-[#B39B83]/45 flex items-baseline justify-between gap-4">
              <span className="font-editorial text-xl text-[#171714]">{item.title}</span>
              <span className="text-xs text-[#55524B]">0{idx + 1}</span>
            </figcaption>
            <p className="text-xs text-[#55524B] mt-0.5">{item.caption}</p>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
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
