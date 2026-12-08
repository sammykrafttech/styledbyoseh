import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { servicesData } from './data/services';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { GallerySection } from './components/sections/GallerySection';
import { HeroSection } from './components/sections/HeroSection';
import { LocationSection } from './components/sections/LocationSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { BookingSection, type BookingStep } from './components/booking/BookingSection';
import { WhatsAppFloat } from './components/ui/WhatsAppFloat';

export function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(servicesData[0].id);
  const [bookingStep, setBookingStep] = useState<BookingStep>(1);
  const [bookingResetKey, setBookingResetKey] = useState(0);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceAndBook = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setBookingStep(2);
    setBookingResetKey((k) => k + 1);
    scrollToBooking();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#30231F]">
        <Navbar onBookNow={scrollToBooking} />

        <main>
          <HeroSection onBookClick={scrollToBooking} />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectServiceAndBook} />
          <GallerySection onBookStyle={handleSelectServiceAndBook} />
          <BookingSection
            selectedServiceId={selectedServiceId}
            onSelectServiceId={setSelectedServiceId}
            step={bookingStep}
            onStepChange={setBookingStep}
            externalResetToken={bookingResetKey}
          />
          <TestimonialsSection />
          <LocationSection onBookClick={scrollToBooking} />
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}

export default App;
