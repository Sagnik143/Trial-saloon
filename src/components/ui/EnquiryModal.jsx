import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Phone, X } from 'lucide-react';
import { SALON_INFO, SERVICES } from '../../data/salon';
import { buildWhatsAppUrl, formatEnquiryText } from '../../utils/whatsapp';

export default function EnquiryModal({ isOpen, initialService = '', onClose }) {
  const [name, setName] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].name);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [previewShown, setPreviewShown] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setService(initialService || SERVICES[0].name);
      setPreviewShown(false);
      setCopied(false);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedDraft = formatEnquiryText({ name, service, preferredDate, message });
  const whatsAppHref = buildWhatsAppUrl({ name, service, preferredDate, message });

  const handleSubmit = (event) => {
    event.preventDefault();
    setPreviewShown(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171714]/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl bg-[#FFFDF9] text-[#171714] border border-[#B39B83]/60 max-h-[90vh] overflow-y-auto p-6 sm:p-10 animate-modal-enter">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment enquiry dialog"
          className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center border border-[#B39B83] text-[#171714] hover:border-[#171714] hover:bg-[#171714] hover:text-[#FFFDF9] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-12 space-y-2 pb-6 border-b border-[#B39B83]/45">
          <p className="text-[0.68rem] tracking-[0.22em] uppercase text-[#682C3B] font-medium">
            {SALON_INFO.name} · Demonstration Enquiry
          </p>
          <h2 id="enquiry-modal-title" className="font-editorial text-3xl sm:text-4xl font-normal">
            Appointment <span className="italic font-light text-[#682C3B]">enquiry.</span>
          </h2>
          <p className="text-xs text-[#55524B] leading-relaxed">
            This interactive demonstration prepares your enquiry draft. To book directly right now,
            please call {SALON_INFO.phone.display}.
          </p>
        </div>

        {!previewShown ? (
          <form onSubmit={handleSubmit} className="pt-6 space-y-5">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-[0.72rem] tracking-[0.16em] uppercase text-[#55524B] mb-2"
              >
                Your name
              </label>
              <input
                id="enquiry-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hannah Taylor"
                className="w-full bg-[#F6F1E8] border border-[#B39B83]/60 px-4 py-3 text-sm text-[#171714] placeholder:text-[#55524B]/60 focus:border-[#682C3B] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-[0.72rem] tracking-[0.16em] uppercase text-[#55524B] mb-2"
                >
                  Selected service
                </label>
                <select
                  id="enquiry-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-[#F6F1E8] border border-[#B39B83]/60 px-4 py-3 text-sm text-[#171714] focus:border-[#682C3B] focus:outline-none"
                >
                  {SERVICES.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                  <option value="General consultation">General consultation</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-date"
                  className="block text-[0.72rem] tracking-[0.16em] uppercase text-[#55524B] mb-2"
                >
                  Preferred date
                </label>
                <input
                  id="enquiry-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-[#F6F1E8] border border-[#B39B83]/60 px-4 py-3 text-sm text-[#171714] focus:border-[#682C3B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-[0.72rem] tracking-[0.16em] uppercase text-[#55524B] mb-2"
              >
                Notes or hair goals
              </label>
              <textarea
                id="enquiry-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your preferred timing, hair history or styling ideas..."
                className="w-full bg-[#F6F1E8] border border-[#B39B83]/60 px-4 py-3 text-sm text-[#171714] placeholder:text-[#55524B]/60 focus:border-[#682C3B] focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 bg-[#682C3B] text-[#FFFDF9] px-6 py-3.5 text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#171714] transition-colors cursor-pointer"
              >
                Preview enquiry summary
              </button>

              {whatsAppHref ? (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#171714]/40 text-[#171714] px-5 py-3.5 text-xs tracking-[0.1em] uppercase font-medium hover:bg-[#171714] hover:text-[#FFFDF9] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setPreviewShown(true)}
                  className="inline-flex items-center justify-center gap-2 border border-[#171714]/40 text-[#171714] px-5 py-3.5 text-xs tracking-[0.1em] uppercase font-medium hover:bg-[#171714] hover:text-[#FFFDF9] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp option</span>
                </button>
              )}
            </div>
          </form>
        ) : (
          <div className="pt-6 space-y-5">
            <div className="bg-[#F6F1E8] border border-[#B39B83]/50 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.68rem] tracking-[0.2em] uppercase text-[#682C3B] font-medium">
                  Demonstration Draft — Not Yet Sent
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs text-[#171714] hover:text-[#682C3B] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy text'}</span>
                </button>
              </div>
              <pre className="font-body text-xs sm:text-sm text-[#171714] whitespace-pre-wrap leading-relaxed">
                {formattedDraft}
              </pre>
            </div>

            <p className="text-xs text-[#55524B] leading-relaxed">
              This is a demonstration preview only—no message has been sent. Please call{' '}
              {SALON_INFO.phone.display} to book directly.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={SALON_INFO.phone.href}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#682C3B] text-[#FFFDF9] px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium hover:bg-[#171714] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {SALON_INFO.phone.display}</span>
              </a>

              <button
                type="button"
                onClick={() => setPreviewShown(false)}
                className="border border-[#B39B83] px-6 py-3.5 text-xs tracking-[0.1em] uppercase font-medium text-[#171714] hover:border-[#171714] transition-colors cursor-pointer"
              >
                Edit details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
