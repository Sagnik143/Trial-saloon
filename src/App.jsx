import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import EditorialIntroSection from './components/sections/EditorialIntroSection';
import SignatureServicesCarousel from './components/sections/SignatureServicesCarousel';
import ColourShowcaseSection from './components/sections/ColourShowcaseSection';
import SignatureMomentSection from './components/sections/SignatureMomentSection';
import InspirationGallery from './components/sections/InspirationGallery';
import SalonStorySection from './components/sections/SalonStorySection';
import ReviewsSection from './components/sections/ReviewsSection';
import AppointmentSection from './components/sections/AppointmentSection';
import LocationSection from './components/sections/LocationSection';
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
    <div className="min-h-screen flex flex-col bg-[#F6F1E8] text-[#171714]">
      <Navbar onOpenEnquiry={openEnquiry} />

      <main className="flex-1">
        <HeroSection onOpenEnquiry={openEnquiry} />
        <EditorialIntroSection />
        <SignatureServicesCarousel onEnquireService={openEnquiry} />
        <ColourShowcaseSection onEnquireService={openEnquiry} />
        <SignatureMomentSection />
        <InspirationGallery />
        <SalonStorySection onOpenEnquiry={openEnquiry} />
        <ReviewsSection />
        <AppointmentSection
          onOpenEnquiry={openEnquiry}
          onOpenWhatsApp={() => setWhatsAppOpen(true)}
        />
        <LocationSection onOpenEnquiry={openEnquiry} />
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
