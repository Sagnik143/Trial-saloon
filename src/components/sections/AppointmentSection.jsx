import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../../data/salon';

export default function AppointmentSection({ onOpenEnquiry, onOpenWhatsApp }) {
  return (
    <section className="bg-[#F6F1E8] text-[#171714] py-20 sm:py-24 lg:py-28 border-b border-[#B39B83]/40">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[0.72rem] tracking-[0.24em] uppercase text-[#682C3B] font-medium">
              Appointments
            </p>
            <h2 className="font-editorial text-[clamp(2.65rem,5.5vw,4.85rem)] leading-[0.96] tracking-[-0.025em] font-normal">
              Your next good hair day{' '}
              <span className="italic font-light text-[#682C3B]">starts here.</span>
            </h2>
            <p className="text-[1rem] leading-[1.72] text-[#55524B] max-w-xl">
              Planning balayage, a colour refresh, curly hair styling or bridal hair in Townsville?
              Send an appointment enquiry or call the salon on {SALON_INFO.phone.display}.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center lg:justify-end gap-3.5">
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center justify-center gap-3 bg-[#682C3B] text-[#FFFDF9] px-7 py-4 text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:bg-[#171714] transition-colors duration-300 cursor-pointer group"
            >
              <span>Appointment enquiry</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={SALON_INFO.phone.href}
              className="inline-flex items-center justify-center gap-2 border border-[#171714]/35 text-[#171714] px-6 py-4 text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:border-[#171714] hover:bg-[#171714] hover:text-[#F6F1E8] transition-colors duration-300"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call salon</span>
            </a>

            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center justify-center gap-2 border border-[#B39B83] text-[#171714] px-5 py-4 text-[0.8rem] font-medium tracking-[0.08em] uppercase hover:border-[#682C3B] hover:text-[#682C3B] transition-colors duration-300 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
