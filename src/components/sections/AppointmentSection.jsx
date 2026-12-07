import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';

export default function AppointmentSection({ onOpenEnquiry, onOpenWhatsApp }) {
  return (
    <section className="bg-[#4E5541] text-[#F5F2EB] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[0.72rem] tracking-[0.22em] uppercase text-[#CEC0AC]">
              Appointments &amp; Consultations
            </p>
            <h2 className="font-editorial text-[clamp(2.6rem,5.4vw,4.5rem)] leading-[0.98] tracking-[-0.025em] font-normal">
              Your next good <span className="italic font-light text-[#E2D9CB]">hair day.</span>
            </h2>
            <p className="text-[1rem] leading-[1.72] text-[#F5F2EB]/85 max-w-xl">
              Whether you are considering dimensional balayage, refreshing your curls or planning
              bridal styling in Townsville, begin with a calm consultation enquiry or speak
              directly with the salon on {SALON_INFO.phone.display}.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center lg:justify-end gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center justify-center gap-3 bg-[#F5F2EB] text-[#242620] px-7 py-4 text-[0.8125rem] font-medium tracking-[0.06em] uppercase hover:bg-[#CEC0AC] transition-colors duration-300 cursor-pointer group"
            >
              <span>Appointment enquiry</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center justify-center gap-2.5 border border-[#CEC0AC]/60 text-[#F5F2EB] px-6 py-4 text-[0.8125rem] font-medium tracking-[0.06em] uppercase hover:bg-[#F5F2EB]/10 transition-colors duration-300 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp enquiry</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
