import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Phone, Sparkles, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 sm:py-28 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Background Decorative Gold Accent Rays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        {/* Sparkle Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/40 text-xs font-medium text-[#D4AF37] backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Experience The Gold Standard in Hair & Beauty</span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Ready For Your <span className="italic font-serif text-gold-gradient">New Look?</span>
        </h2>

        {/* Sub-text */}
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Book your personalized consultation or treatment at Smart N Shiny today. Located conveniently at Rangoli Plaza, Vaishali Nagar, Jaipur.
        </p>

        {/* Buttons Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#B8860B] text-[#0F172A] font-bold px-8 py-4 rounded-luxury text-sm tracking-wide shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
            id="finalcta-book-appointment-btn"
          >
            <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Book Appointment</span>
          </button>

          <a
            href={`tel:${SALON_INFO.rawPhone}`}
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 px-7 py-4 rounded-luxury text-sm font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2"
            id="finalcta-call-now-btn"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>Call Now ({SALON_INFO.phone})</span>
          </a>

          <a
            href={SALON_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-4 rounded-luxury text-sm font-semibold tracking-wide shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/wa"
            id="finalcta-whatsapp-btn"
          >
            <WhatsAppIcon className="w-4 h-4 text-white group-hover/wa:scale-110 transition-transform" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Address Footer Line */}
        <div className="pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-gray-400">
          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Rangoli Plaza, Maharana Pratap Road, Near Rangoli Garden, Vaishali Nagar, Jaipur</span>
        </div>

      </div>
    </section>
  );
};
