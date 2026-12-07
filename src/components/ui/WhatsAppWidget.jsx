import { useState } from 'react';
import { Check, Copy, Phone, X } from 'lucide-react';
import { SALON_INFO, SERVICES } from '../../data/salon';
import { buildWhatsAppUrl, formatEnquiryText } from '../../utils/whatsapp';

/**
 * Recognisable WhatsApp silhouette mark without harsh neon colours.
 */
function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.53 2 2.06 6.46 2.06 11.97c0 1.77.46 3.5 1.34 5.02L2 22l5.15-1.35a9.94 9.94 0 0 0 4.89 1.28h.01c5.51 0 9.97-4.46 9.98-9.97A9.93 9.93 0 0 0 12.04 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.42 8.23c-.19-.42-.39-.43-.57-.44h-.49c-.17 0-.45.06-.68.32-.23.26-.89.87-.89 2.12s.91 2.46 1.04 2.63c.13.17 1.76 2.82 4.35 3.84 2.15.85 2.59.68 3.06.64.47-.04 1.5-.61 1.71-1.2.21-.59.21-1.1.15-1.2-.06-.11-.23-.17-.49-.3-.25-.13-1.5-.74-1.73-.82-.23-.09-.4-.13-.57.13-.17.25-.66.82-.81.99-.15.17-.3.19-.55.06-.26-.13-1.08-.4-2.06-1.27-.76-.68-1.28-1.52-1.43-1.77-.15-.26-.02-.4.11-.52.12-.12.26-.3.38-.45.13-.15.17-.26.26-.43.08-.17.04-.32-.02-.45-.06-.13-.56-1.38-.78-1.88Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function WhatsAppWidget({ isOpen, onToggle, onOpenFullModal }) {
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const whatsAppUrl = buildWhatsAppUrl({
    service: selectedService,
    message: note,
  });

  const handleCopyDraft = async () => {
    const draft = formatEnquiryText({ service: selectedService, message: note });
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp enquiry preview"
          className="w-[calc(100vw-2.5rem)] sm:w-[348px] bg-[#FAF8F4] text-[#242620] border border-[#CEC0AC] shadow-[0_18px_48px_rgba(36,38,32,0.14)] animate-fade-soft"
        >
          <div className="bg-[#242620] text-[#F5F2EB] px-5 py-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.65rem] tracking-[0.2em] uppercase text-[#CEC0AC]">
                WhatsApp Enquiry
              </p>
              <p className="font-editorial text-xl leading-tight mt-0.5">{SALON_INFO.name}</p>
            </div>
            <button
              type="button"
              onClick={onToggle}
              aria-label="Close WhatsApp enquiry panel"
              className="w-8 h-8 inline-flex items-center justify-center text-[#CEC0AC] hover:text-[#F5F2EB] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <p className="text-xs leading-relaxed text-[#43463C]">
              Draft an appointment enquiry for {SALON_INFO.name}. Direct WhatsApp messaging is
              ready to activate once the salon number is confirmed.
            </p>

            <div>
              <label
                htmlFor="wa-service"
                className="block text-[0.65rem] tracking-[0.18em] uppercase text-[#5F6256] mb-1.5"
              >
                Treatment of interest
              </label>
              <select
                id="wa-service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-[#F5F2EB] border border-[#CEC0AC] px-3 py-2.5 text-xs text-[#242620] focus:border-[#242620] focus:outline-none"
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="wa-note"
                className="block text-[0.65rem] tracking-[0.18em] uppercase text-[#5F6256] mb-1.5"
              >
                Your message
              </label>
              <textarea
                id="wa-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Preferred day or brief question..."
                className="w-full bg-[#F5F2EB] border border-[#CEC0AC] px-3 py-2 text-xs text-[#242620] placeholder:text-[#5F6256]/65 focus:border-[#242620] focus:outline-none resize-none"
              />
            </div>

            <div className="space-y-2 pt-1">
              {whatsAppUrl ? (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#4E5541] text-[#F5F2EB] px-4 py-3 text-xs tracking-[0.08em] uppercase font-medium hover:bg-[#242620] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Continue to WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#4E5541] text-[#F5F2EB] px-4 py-3 text-xs tracking-[0.08em] uppercase font-medium hover:bg-[#242620] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Enquiry draft copied' : 'Copy WhatsApp draft'}</span>
                </button>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <a
                  href={SALON_INFO.phone.href}
                  className="inline-flex items-center gap-1.5 text-xs text-[#242620] hover:text-[#656D55] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {SALON_INFO.phone.display}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onToggle();
                    onOpenFullModal(selectedService);
                  }}
                  className="text-xs underline underline-offset-4 text-[#43463C] hover:text-[#242620] cursor-pointer"
                >
                  Full enquiry form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Trigger */}
      <div className="group relative flex items-center">
        {!isOpen && (
          <span className="hidden sm:inline-block mr-3 px-3 py-1.5 bg-[#242620] text-[#F5F2EB] text-[0.7rem] tracking-[0.08em] uppercase opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            WhatsApp enquiry
          </span>
        )}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close WhatsApp enquiry' : 'Open WhatsApp enquiry'}
          className="w-13 h-13 sm:w-14 sm:h-14 bg-[#242620] text-[#F5F2EB] border border-[#CEC0AC]/35 hover:bg-[#4E5541] transition-colors duration-300 inline-flex items-center justify-center shadow-[0_10px_28px_rgba(36,38,32,0.22)] cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <WhatsAppIcon className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
