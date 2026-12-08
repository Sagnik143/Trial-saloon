import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../utils/motion';

const COLOUR_DIRECTIONS = [
  {
    id: 'balayage-tone',
    label: 'Sun-lit Balayage',
    service: 'Balayage',
    swatches: ['#D7B98E', '#B69168', '#6B5342'],
    note: 'Softly blended ribbons placed around your face and lengths for natural grow-out.',
    image: '/images/gallery-balayage.webp',
    alt: 'Sun-lit blonde balayage inspiration in natural afternoon light',
  },
  {
    id: 'dimensional-brunette',
    label: 'Glossy Brunette',
    service: 'Hair colouring',
    swatches: ['#3D2820', '#5A3A2C', '#8C624A'],
    note: 'Rich espresso and warm chestnut tones formulated for depth and light reflection.',
    image: '/images/gallery-colour.webp',
    alt: 'Glossy dimensional brunette hair inspiration',
  },
  {
    id: 'natural-curl',
    label: 'Defined Curls',
    service: 'Curly hair styling',
    swatches: ['#282421', '#5D483A', '#B39B83'],
    note: 'Hydrated curl shaping designed to hold natural bounce in Queensland warmth.',
    image: '/images/gallery-curly.webp',
    alt: 'Natural curly hair inspiration in studio light',
  },
  {
    id: 'bridal-finish',
    label: 'Bridal & Occasion',
    service: 'Bridal hair',
    swatches: ['#E7DDD0', '#B39B83', '#682C3B'],
    note: 'Softly structured updos and classic silhouettes balanced for comfort and photographs.',
    image: '/images/gallery-bridal.webp',
    alt: 'Modern bridal hair styling inspiration',
  },
];

export default function ColourShowcaseSection({ onEnquireService }) {
  const [selectedId, setSelectedId] = useState(COLOUR_DIRECTIONS[0].id);
  const sectionRef = useRef(null);
  const current = COLOUR_DIRECTIONS.find((d) => d.id === selectedId) || COLOUR_DIRECTIONS[0];

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.colour-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#FFFDF9] text-[#171714] py-20 sm:py-24 lg:py-28 border-t border-[#B39B83]/40"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Interactive Selector Column */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-3">
              <p className="text-[0.72rem] tracking-[0.24em] uppercase text-[#682C3B] font-medium">
                Styling Inspiration
              </p>
              <h2 className="font-editorial text-[clamp(2.35rem,4.4vw,3.7rem)] leading-[1.02] tracking-[-0.02em] font-normal">
                See the <span className="italic font-light text-[#682C3B]">possibilities.</span>
              </h2>
              <p className="text-sm text-[#55524B] leading-relaxed">
                Select a tone and finish direction to preview styling inspiration for your next
                visit.
              </p>
            </div>

            <div className="divide-y divide-[#B39B83]/45 border-y border-[#B39B83]/45">
              {COLOUR_DIRECTIONS.map((item) => {
                const active = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                      active ? 'text-[#171714]' : 'text-[#55524B] hover:text-[#171714]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`w-2 h-2 transition-colors ${
                          active ? 'bg-[#682C3B]' : 'bg-[#B39B83]/50'
                        }`}
                      />
                      <span className="font-editorial text-2xl">{item.label}</span>
                    </span>

                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      {item.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 border border-[#171714]/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <p className="text-sm text-[#2F2D28] leading-relaxed">{current.note}</p>
              <button
                type="button"
                onClick={() => onEnquireService(current.service)}
                className="inline-flex items-center gap-2.5 bg-[#171714] text-[#F6F1E8] px-6 py-3.5 text-xs tracking-[0.08em] uppercase font-medium hover:bg-[#682C3B] transition-colors cursor-pointer group"
              >
                <span>Enquire about {current.service}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Visual Frame */}
          <div className="lg:col-span-7">
            <div className="editorial-image-wrap aspect-[4/3] bg-[#E5DDD0]">
              <img
                key={current.id}
                src={current.image}
                alt={current.alt}
                className="w-full h-full object-cover object-[50%_28%]"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#55524B]">
              <span>{current.label} — {current.service}</span>
              <span>Styling inspiration only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
