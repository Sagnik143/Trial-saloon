import { ArrowUpRight } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';

export default function BrandStorySection({ onOpenEnquiry }) {
  return (
    <section
      id="about"
      className="bg-[#242620] text-[#F5F2EB] py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Studio Image */}
          <div className="lg:col-span-5">
            <div className="editorial-image-wrap aspect-[4/5] bg-[#34372E]">
              <img
                src="/images/story-atelier.webp"
                alt="Calm boutique salon studio atmosphere with warm plaster walls, travertine and soft afternoon light"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#CEC0AC]/80">
              <span>{SALON_INFO.tagline}</span>
              <span>Railway Estate, Townsville</span>
            </div>
          </div>

          {/* Brand Philosophy Column */}
          <div className="lg:col-span-6 lg:col-start-7 space-y-8">
            <div className="space-y-4">
              <p className="text-[0.72rem] tracking-[0.22em] uppercase text-[#CEC0AC]">
                Our Philosophy
              </p>
              <h2 className="font-editorial text-[clamp(2.4rem,4.6vw,3.95rem)] leading-[1.02] tracking-[-0.02em] font-normal text-[#F5F2EB]">
                Beauty, on your <span className="italic font-light text-[#CEC0AC]">own terms.</span>
              </h2>
            </div>

            <div className="space-y-5 text-[1rem] leading-[1.78] text-[#F5F2EB]/82 max-w-xl">
              <p>
                {SALON_INFO.name}—formerly known to locals as {SALON_INFO.formerName}—is a quiet
                space in Railway Estate built around unhurried conversation and considered craft.
              </p>
              <p>
                Rather than rushing through trend cycles, every appointment starts with listening:
                how your hair naturally falls, how your skin responds, and how you want to feel
                long after you step back into Townsville sunlight.
              </p>
              <p className="text-[#CEC0AC]">
                Personal identity isn&apos;t added on—it&apos;s brought forward in the finest
                details.
              </p>
            </div>

            <div className="pt-4 border-t border-[#F5F2EB]/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#CEC0AC]">
                  Continuity
                </p>
                <p className="text-sm text-[#F5F2EB]/90 mt-1.5 leading-relaxed">
                  Evolving from {SALON_INFO.formerName} with the same neighbourhood warmth in
                  Railway Estate.
                </p>
              </div>
              <div>
                <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#CEC0AC]">
                  Reputation
                </p>
                <p className="text-sm text-[#F5F2EB]/90 mt-1.5 leading-relaxed">
                  {SALON_INFO.rating.score} out of {SALON_INFO.rating.scale} stars across{' '}
                  {SALON_INFO.rating.reviewCount} {SALON_INFO.rating.source}.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-3 border border-[#CEC0AC]/60 text-[#F5F2EB] px-7 py-4 text-[0.8125rem] font-medium tracking-[0.06em] uppercase hover:bg-[#F5F2EB] hover:text-[#242620] transition-colors duration-300 cursor-pointer group"
              >
                <span>Start a consultation enquiry</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
