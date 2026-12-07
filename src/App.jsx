import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import TrustStrip from './components/sections/TrustStrip';
import ServicesSection from './components/sections/ServicesSection';
import BrandStorySection from './components/sections/BrandStorySection';
import InspirationGallery from './components/sections/InspirationGallery';
import LocationSection from './components/sections/LocationSection';
import AppointmentSection from './components/sections/AppointmentSection';
import EnquiryModal from './components/ui/EnquiryModal';
import WhatsAppWidget from './components/ui/WhatsAppWidget';

export default function App() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  const openEnquiry = (serviceName = '') => {
    setSelectedService(serviceName);
    setWhatsAppOpen(false);
    setEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#242620]">
      <Navbar onOpenEnquiry={openEnquiry} />

      <main className="flex-1">
        <HeroSection onOpenEnquiry={openEnquiry} />
        <TrustStrip />
        <ServicesSection onEnquireService={openEnquiry} />
        <BrandStorySection onOpenEnquiry={openEnquiry} />
        <InspirationGallery />
        <LocationSection onOpenEnquiry={openEnquiry} />
        <AppointmentSection
          onOpenEnquiry={openEnquiry}
          onOpenWhatsApp={() => setWhatsAppOpen(true)}
        />
      </main>

      <Footer onOpenEnquiry={openEnquiry} />

      <EnquiryModal
        isOpen={enquiryModalOpen}
        initialService={selectedService}
        onClose={() => setEnquiryModalOpen(false)}
      />

      <WhatsAppWidget
        isOpen={whatsAppOpen}
        onToggle={() => setWhatsAppOpen((prev) => !prev)}
        onOpenFullModal={(svc) => openEnquiry(svc)}
      />
    </div>
  );
}
