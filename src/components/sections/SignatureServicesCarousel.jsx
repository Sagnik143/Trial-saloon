import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { SERVICES } from '../../data/salon';
import { prefersReducedMotion } from '../../utils/motion';

function wrapOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function SignatureServicesCarousel({ onEnquireService }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const sectionRef = useRef(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startY: 0,
    deltaX: 0,
    moved: false,
  });
  const total = SERVICES.length;
  const activeService = SERVICES[activeIndex];

  const goTo = useCallback(
    (next) => {
      setActiveIndex(((next % total) + total) % total);
    },
    [total]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || isHovered || !isInView || prefersReducedMotion()) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, isInView, total]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      deltaX: 0,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      dragState.current.moved = true;
    }
    dragState.current.deltaX = dx;
  };

  const handlePointerUp = () => {
    if (!dragState.current.active) return;
    const { deltaX, moved } = dragState.current;
    dragState.current.active = false;
    if (moved && Math.abs(deltaX) > 40) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 40);
  };

  const getCardStyle = (offset) => {
    const abs = Math.abs(offset);
    if (abs > 2 || (isMobile && abs > 1)) {
      return {
        transform: `translate3d(${offset * 125}%, 0, -420px) scale(0.55)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      };
    }

    if (isMobile) {
      const tx = offset * 74;
      const scale = offset === 0 ? 1 : 0.84;
      const rot = offset * -12;
      const tz = offset === 0 ? 0 : -110;
      return {
        transform: `translate3d(${tx}%, 0, ${tz}px) rotateY(${rot}deg) scale(${scale})`,
        opacity: offset === 0 ? 1 : 0.58,
        zIndex: 20 - abs * 5,
        pointerEvents: 'auto',
      };
    }

    const desktopMap = {
      0: { tx: 0, tz: 0, rot: 0, scale: 1, opacity: 1, z: 30 },
      1: { tx: 60, tz: -140, rot: -18, scale: 0.85, opacity: 0.86, z: 20 },
      '-1': { tx: -60, tz: -140, rot: 18, scale: 0.85, opacity: 0.86, z: 20 },
      2: { tx: 108, tz: -270, rot: -30, scale: 0.7, opacity: 0.56, z: 10 },
      '-2': { tx: -108, tz: -270, rot: 30, scale: 0.7, opacity: 0.56, z: 10 },
    };

    const cfg = desktopMap[String(offset)];
    return {
      transform: `translate3d(${cfg.tx}%, 0, ${cfg.tz}px) rotateY(${cfg.rot}deg) scale(${cfg.scale})`,
      opacity: cfg.opacity,
      zIndex: cfg.z,
      pointerEvents: 'auto',
    };
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="bg-[#F6F1E8] text-[#171714] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centred Editorial Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-[0.72rem] tracking-[0.28em] uppercase text-[#682C3B] font-medium">
            THE BEAUTY COLLECTION
          </p>
          <h2 className="font-editorial text-[clamp(2.55rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.025em] font-normal">
            Find your <span className="italic font-light text-[#682C3B]">signature look.</span>
          </h2>
        </div>

        {/* 3D Coverflow Stage with Flanking Navigation Controls */}
        <div className="relative mt-10 sm:mt-14">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous service"
            className="hidden md:inline-flex absolute left-0 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full border border-[#B39B83] bg-[#FFFDF9]/90 text-[#171714] items-center justify-center hover:bg-[#171714] hover:text-[#FFFDF9] hover:border-[#171714] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next service"
            className="hidden md:inline-flex absolute right-0 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full border border-[#B39B83] bg-[#FFFDF9]/90 text-[#171714] items-center justify-center hover:bg-[#171714] hover:text-[#FFFDF9] hover:border-[#171714] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Salon services 3D carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                goNext();
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goPrev();
              }
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              handlePointerUp();
            }}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative h-[440px] sm:h-[520px] lg:h-[580px] flex items-center justify-center select-none touch-pan-y focus-visible:outline-[#682C3B]"
            style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
          >
            {SERVICES.map((service, index) => {
              const offset = wrapOffset(index, activeIndex, total);
              const isCenter = offset === 0;
              const style = getCardStyle(offset);

              return (
                <div
                  key={service.id}
                  style={{
                    ...style,
                    transition:
                      'transform 580ms cubic-bezier(0.22, 1, 0.36, 1), opacity 480ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  onClick={() => {
                    if (dragState.current.moved) return;
                    if (!isCenter) goTo(index);
                  }}
                  className={`absolute w-[76vw] max-w-[310px] sm:w-[340px] lg:w-[390px] aspect-[3/4] overflow-hidden bg-[#171714] rounded-md ${
                    isCenter
                      ? 'shadow-[0_32px_70px_-16px_rgba(23,23,20,0.48)] cursor-grab active:cursor-grabbing'
                      : 'shadow-[0_18px_36px_-14px_rgba(23,23,20,0.3)] cursor-pointer'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    draggable={false}
                    className="w-full h-full object-cover object-[50%_22%] pointer-events-none"
                  />

                  <div
                    className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: isCenter
                        ? 'linear-gradient(to top, rgba(23,23,20,0.88) 0%, rgba(23,23,20,0.28) 44%, rgba(23,23,20,0.12) 100%)'
                        : 'linear-gradient(to top, rgba(23,23,20,0.82) 0%, rgba(23,23,20,0.38) 100%)',
                    }}
                  />

                  {/* Top Card Number */}
                  <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-[0.7rem] tracking-[0.22em] text-[#DFD5C9] pointer-events-none">
                    <span>{service.number}</span>
                    {isCenter && <span className="uppercase text-[0.62rem]">0{total}</span>}
                  </div>

                  {/* Bottom Card Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                    <div className="pointer-events-none">
                      <h3 className="font-editorial text-2xl sm:text-[2rem] leading-tight text-[#FFFDF9]">
                        {service.name}
                      </h3>
                      {isCenter && (
                        <p className="text-xs sm:text-[0.8125rem] text-[#F6F1E8]/85 mt-1.5 line-clamp-2 max-w-[26ch]">
                          {service.subtitle}
                        </p>
                      )}
                    </div>

                    {isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEnquireService(service.name);
                        }}
                        aria-label={`Enquire about ${service.name}`}
                        className="shrink-0 w-10 h-10 rounded-full bg-[#682C3B] text-[#FFFDF9] inline-flex items-center justify-center hover:bg-[#FFFDF9] hover:text-[#171714] transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Progress Dots, Mobile Controls & Active Description */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center text-center gap-5 max-w-xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous service"
              className="md:hidden w-9 h-9 rounded-full border border-[#B39B83] text-[#171714] inline-flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2" aria-label="Select service">
              {SERVICES.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show ${svc.name}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-[#682C3B]'
                      : 'w-2 bg-[#B39B83]/55 hover:bg-[#171714]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next service"
              className="md:hidden w-9 h-9 rounded-full border border-[#B39B83] text-[#171714] inline-flex items-center justify-center cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
              className="w-8 h-8 rounded-full border border-[#B39B83]/50 text-[#55524B] inline-flex items-center justify-center hover:border-[#171714] hover:text-[#171714] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>

          <p className="text-[0.95rem] leading-[1.68] text-[#55524B]">
            {activeService.description}
          </p>

          <button
            type="button"
            onClick={() => onEnquireService(activeService.name)}
            className="inline-flex items-center gap-2.5 bg-[#171714] text-[#FFFDF9] px-6 py-3.5 text-[0.78rem] font-medium tracking-[0.08em] uppercase hover:bg-[#682C3B] transition-colors duration-300 cursor-pointer group"
          >
            <span>Enquire: {activeService.name}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
