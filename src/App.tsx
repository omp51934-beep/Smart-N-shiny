import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Reviews } from './components/Reviews';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] font-body selection:bg-[#D4AF37] selection:text-white flex flex-col">
      {/* Header Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <Services onSelectService={(title) => handleOpenBooking(title)} />
        <WhyChooseUs />
        <Reviews />
        <FinalCTA onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* Minimal Luxury Footer */}
      <Footer />

      {/* Booking Drawer / Modal */}
      <BookingModal
        isOpen={bookingOpen}
        preSelectedService={selectedService}
        onClose={() => setBookingOpen(false)}
      />

      {/* Floating Mobile Touch Controls */}
      <FloatingActions onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
}
