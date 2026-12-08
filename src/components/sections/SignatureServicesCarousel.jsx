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
    if (moved && Math.abs(deltaX) > 42) {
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
        transform: `translate3d(${offset * 120}px, 0, -420px) scale(0.55)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      };
    }

    if (isMobile) {
      const tx = offset * 76;
      const scale = offset === 0 ? 1 : 0.84;
      const rot = offset * -10;
      const tz = offset === 0 ? 0 : -110;
      return {
        transform: `translate3d(${tx}%, 0, ${tz}px) rotateY(${rot}deg) scale(${scale})`,
        opacity: offset === 0 ? 1 : 0.55,
        zIndex: 20 - abs * 5,
        pointerEvents: 'auto',
      };
    }

    const desktopMap = {
      0: { tx: 0, tz: 0, rot: 0, scale: 1, opacity: 1, z: 30 },
      1: { tx: 62, tz: -130, rot: -18, scale: 0.85, opacity: 0.86, z: 20 },
      '-1': { tx: -62, tz: -130, rot: 18, scale: 0.85, opacity: 0.86, z: 20 },
      2: { tx: 112, tz: -260, rot: -30, scale: 0.7, opacity: 0.56, z: 10 },
      '-2': { tx: -112, tz: -260, rot: 30, scale: 0.7, opacity: 0.56, z: 10 },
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
      className="bg-[#FFFDF9] text-[#171714] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 sm:pb-12 border-b border-[#B39B83]/45 items-end">
          <div className="lg:col-span-7">
            <p className="text-[0.72rem] tracking-[0.26em] uppercase text-[#682C3B] font-medium mb-3">
              THE BEAUTY COLLECTION
            </p>
            <h2 className="font-editorial text-[clamp(2.5rem,5vw,4.3rem)] leading-[0.98] tracking-[-0.025em] font-normal">
              Find your <span className="italic font-light text-[#682C3B]">signature look.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-end justify-between gap-4">
            <p className="text-[0.95rem] leading-[1.68] text-[#55524B] max-w-sm">
              Six tailored hair and beauty services—drag, swipe or use the controls to explore each
              treatment.
            </p>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous service"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#B39B83] text-[#171714] hover:bg-[#171714] hover:text-[#F6F1E8] hover:border-[#171714] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next service"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#B39B83] text-[#171714] hover:bg-[#171714] hover:text-[#F6F1E8] hover:border-[#171714] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
                className="w-11 h-11 inline-flex items-center justify-center border border-[#B39B83]/60 text-[#55524B] hover:border-[#171714] hover:text-[#171714] transition-colors cursor-pointer"
                title={isPaused ? 'Play' : 'Pause'}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* 3D Coverflow Stage */}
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
          className="relative mt-10 sm:mt-12 h-[420px] sm:h-[490px] lg:h-[540px] flex items-center justify-center select-none touch-pan-y focus-visible:outline-[#682C3B]"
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
                    'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                onClick={() => {
                  if (dragState.current.moved) return;
                  if (!isCenter) goTo(index);
                }}
                className={`absolute w-[74vw] max-w-[300px] sm:w-[320px] lg:w-[360px] aspect-[3/4] overflow-hidden bg-[#171714] ${
                  isCenter
                    ? 'shadow-[0_28px_60px_-15px_rgba(23,23,20,0.42)] cursor-grab active:cursor-grabbing'
                    : 'shadow-[0_18px_36px_-15px_rgba(23,23,20,0.28)] cursor-pointer'
                }`}
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  draggable={false}
                  className="w-full h-full object-cover object-[50%_22%] pointer-events-none"
                />

                {/* Subtle darkening for inactive depth & legible bottom caption */}
                <div
                  className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: isCenter
                      ? 'linear-gradient(to top, rgba(23,23,20,0.82) 0%, rgba(23,23,20,0.18) 42%, transparent 100%)'
                      : 'rgba(23,23,20,0.34)',
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3 pointer-events-none">
                  <div>
                    <span className="block text-[0.66rem] tracking-[0.22em] uppercase text-[#B39B83]">
                      {service.number}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-[1.85rem] leading-tight text-[#FFFDF9] mt-0.5">
                      {service.name}
                    </h3>
                  </div>

                  {isCenter && (
                    <span className="text-[0.65rem] tracking-[0.18em] uppercase text-[#F6F1E8]/85 border-b border-[#B39B83] pb-0.5">
                      Selected
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Service Details & Minimal Progress Bar */}
        <div className="mt-8 sm:mt-10 pt-8 border-t border-[#B39B83]/45 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#682C3B] font-medium">
              <span>
                {activeService.number} / 0{total}
              </span>
              <span className="w-5 h-[1px] bg-[#B39B83]" aria-hidden="true" />
              <span>{activeService.subtitle}</span>
            </div>
            <p className="text-[0.98rem] leading-[1.7] text-[#2F2D28] max-w-2xl">
              {activeService.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-5">
            {/* Minimal slide indicators */}
            <div className="flex items-center gap-1.5" aria-label="Select service">
              {SERVICES.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show ${svc.name}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-[3px] transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-[#682C3B]'
                      : 'w-3.5 bg-[#B39B83]/45 hover:bg-[#171714]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => onEnquireService(activeService.name)}
              className="inline-flex items-center gap-2.5 bg-[#682C3B] text-[#FFFDF9] px-6 py-3.5 text-[0.78rem] font-medium tracking-[0.08em] uppercase hover:bg-[#171714] transition-colors duration-300 cursor-pointer group shrink-0"
            >
              <span>Enquire: {activeService.name}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
