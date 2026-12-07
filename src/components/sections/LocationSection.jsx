import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';

export default function LocationSection({ onOpenEnquiry }) {
  const mapsSearchUrl =
    'https://www.google.com/maps/search/?api=1&query=7+Railway+Ave+Railway+Estate+QLD+4810+Australia';

  return (
    <section
      id="contact"
      className="bg-[#F5F2EB] py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Salon Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[0.72rem] tracking-[0.22em] uppercase text-[#656D55]">
                Visit the Studio
              </p>
              <h2 className="font-editorial text-[clamp(2.35rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.02em] font-normal text-[#242620]">
                Your neighbourhood <span className="italic font-light">salon.</span>
              </h2>
            </div>

            <div className="divide-y divide-[#CEC0AC] border-y border-[#CEC0AC]">
              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[#656D55] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#5F6256]">
                    Address
                  </p>
                  <p className="text-[1rem] text-[#242620] font-medium mt-1">
                    {SALON_INFO.name}
                  </p>
                  <p className="text-sm text-[#43463C] mt-0.5">{SALON_INFO.address.full}</p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-4 h-4 text-[#656D55] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#5F6256]">
                    Telephone
                  </p>
                  <a
                    href={SALON_INFO.phone.href}
                    className="editorial-link text-[1.05rem] text-[#242620] font-medium mt-1"
                  >
                    {SALON_INFO.phone.display}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-4 h-4 text-[#656D55] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#5F6256]">
                    Hours
                  </p>
                  <p className="text-sm text-[#242620] font-medium mt-1">
                    Wednesday: Opens at {SALON_INFO.hours.wednesdayOpen}
                  </p>
                  <p className="text-xs text-[#5F6256] mt-1 leading-relaxed">
                    {SALON_INFO.hours.enquiryNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-2.5 bg-[#242620] text-[#F5F2EB] px-6 py-3.5 text-[0.8125rem] font-medium tracking-[0.05em] uppercase hover:bg-[#4E5541] transition-colors duration-300 cursor-pointer group"
              >
                <span>Appointment enquiry</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href={SALON_INFO.phone.href}
                className="inline-flex items-center gap-2 border border-[#242620]/30 px-6 py-3.5 text-[0.8125rem] font-medium tracking-[0.05em] uppercase text-[#242620] hover:border-[#242620] transition-colors"
              >
                <span>Call salon</span>
              </a>
            </div>
          </div>

          {/* Architectural Neighbourhood Map Graphic */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF8F4] border border-[#CEC0AC] p-5 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#CEC0AC]/70">
                <div>
                  <p className="text-[0.68rem] tracking-[0.2em] uppercase text-[#5F6256]">
                    Railway Estate · Townsville
                  </p>
                  <p className="font-editorial text-xl text-[#242620] mt-0.5">
                    {SALON_INFO.address.street}
                  </p>
                </div>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs tracking-[0.12em] uppercase font-medium text-[#242620] shrink-0"
                >
                  <span>Open directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Custom Architectural Cartographic Graphic */}
              <div className="relative aspect-[16/10] w-full bg-[#F5F2EB] border border-[#CEC0AC]/60 overflow-hidden">
                <svg
                  viewBox="0 0 800 500"
                  className="w-full h-full"
                  role="img"
                  aria-label="Minimalist architectural map showing 7 Railway Avenue in Railway Estate, Townsville"
                >
                  {/* Background & subtle parcel grid */}
                  <rect width="800" height="500" fill="#F5F2EB" />
                  <g stroke="#E2D9CB" strokeWidth="1">
                    <line x1="0" y1="100" x2="800" y2="100" />
                    <line x1="0" y1="200" x2="800" y2="200" />
                    <line x1="0" y1="300" x2="800" y2="300" />
                    <line x1="0" y1="400" x2="800" y2="400" />
                    <line x1="160" y1="0" x2="160" y2="500" />
                    <line x1="320" y1="0" x2="320" y2="500" />
                    <line x1="480" y1="0" x2="480" y2="500" />
                    <line x1="640" y1="0" x2="640" y2="500" />
                  </g>

                  {/* Ross Creek Organic Water Curve */}
                  <path
                    d="M -20 95 C 120 110, 200 45, 340 60 C 480 75, 560 140, 820 115 L 820 -20 L -20 -20 Z"
                    fill="#E5E1D5"
                  />
                  <path
                    d="M -20 95 C 120 110, 200 45, 340 60 C 480 75, 560 140, 820 115"
                    fill="none"
                    stroke="#CEC0AC"
                    strokeWidth="1.5"
                  />
                  <text
                    x="220"
                    y="45"
                    fill="#5F6256"
                    fontSize="11"
                    letterSpacing="4"
                    fontFamily="Manrope, sans-serif"
                  >
                    ROSS CREEK
                  </text>

                  {/* Neighbourhood Road Lines */}
                  <g stroke="#CEC0AC" strokeWidth="10" strokeLinecap="round">
                    <line x1="60" y1="245" x2="740" y2="205" />
                    <line x1="120" y1="365" x2="720" y2="335" />
                    <line x1="255" y1="125" x2="295" y2="455" />
                    <line x1="560" y1="135" x2="520" y2="455" />
                  </g>

                  {/* Highlighted Railway Avenue */}
                  <line
                    x1="150"
                    y1="145"
                    x2="475"
                    y2="440"
                    stroke="#656D55"
                    strokeOpacity="0.32"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <line
                    x1="150"
                    y1="145"
                    x2="475"
                    y2="440"
                    stroke="#656D55"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  {/* Street Labels */}
                  <text
                    x="188"
                    y="165"
                    fill="#242620"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="2.5"
                    transform="rotate(42 188 165)"
                    fontFamily="Manrope, sans-serif"
                  >
                    RAILWAY AVENUE
                  </text>
                  <text
                    x="570"
                    y="198"
                    fill="#5F6256"
                    fontSize="10"
                    letterSpacing="2"
                    fontFamily="Manrope, sans-serif"
                  >
                    RAILWAY ESTATE
                  </text>

                  {/* Salon Location Marker at 7 Railway Ave */}
                  <g transform="translate(306, 286)">
                    <circle cx="0" cy="0" r="28" fill="#656D55" fillOpacity="0.14" />
                    <circle cx="0" cy="0" r="10" fill="#242620" />
                    <circle cx="0" cy="0" r="3.5" fill="#F5F2EB" />
                  </g>

                  {/* Crisp Architectural Callout */}
                  <g transform="translate(338, 250)">
                    <rect
                      x="0"
                      y="0"
                      width="206"
                      height="56"
                      fill="#FAF8F4"
                      stroke="#242620"
                      strokeWidth="1"
                    />
                    <text
                      x="14"
                      y="23"
                      fill="#242620"
                      fontSize="14"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                      fontWeight="600"
                    >
                      ID Hair and Beauty
                    </text>
                    <text
                      x="14"
                      y="41"
                      fill="#5F6256"
                      fontSize="10.5"
                      fontFamily="Manrope, sans-serif"
                    >
                      7 Railway Ave, QLD 4810
                    </text>
                  </g>
                </svg>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F6256]">
                <span>{SALON_INFO.address.region}</span>
                <span>{SALON_INFO.rating.score} ★ ({SALON_INFO.rating.reviewCount} Google reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
