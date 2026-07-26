import React from 'react';
import { Calendar, Phone, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingActionsProps {
  onOpenBooking: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenBooking }) => {
  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 glass-dark border border-[#D4AF37]/30 rounded-full p-2 shadow-2xl flex items-center justify-between text-white">
      
      {/* Book Appointment CTA */}
      <button
        onClick={onOpenBooking}
        className="flex-1 bg-[#D4AF37] text-[#0F172A] font-bold py-2.5 px-3 rounded-full text-xs flex items-center justify-center gap-1.5 shadow-md"
        id="floating-book-btn"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Book Appointment</span>
      </button>

      {/* WhatsApp Action */}
      <a
        href={SALON_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors ml-2"
        title="WhatsApp Salon"
        id="floating-whatsapp-btn"
      >
        <WhatsAppIcon className="w-4 h-4 fill-current" />
      </a>

      {/* Call Action */}
      <a
        href={`tel:${SALON_INFO.rawPhone}`}
        className="p-2.5 rounded-full bg-white/10 text-[#D4AF37] hover:bg-white/20 transition-colors ml-1.5"
        title="Call Salon"
        id="floating-call-btn"
      >
        <Phone className="w-4 h-4" />
      </a>

      {/* Maps Directions */}
      <a
        href={SALON_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors ml-1.5"
        title="Directions on Google Maps"
        id="floating-maps-btn"
      >
        <MapPin className="w-4 h-4" />
      </a>

    </div>
  );
};
