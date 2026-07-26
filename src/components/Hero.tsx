import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Star, ArrowDown, MapPin, Sparkles, ShieldCheck } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { WhatsAppIcon } from './WhatsAppIcon';
const heroSalonImg = 'https://i.ibb.co/Jj1b3WDJ/IMG-3065.jpg';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative min-h-[92vh] pt-32 sm:pt-36 pb-16 flex items-center justify-center overflow-hidden bg-[#FAFAF8]">
      {/* Background Luxury Salon Image with Enhanced Visibility & Smooth Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src={heroSalonImg} 
          alt="Luxury Salon Atmosphere" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-[0.38] filter blur-[1px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF8]/95 via-[#FAFAF8]/70 to-[#FAFAF8]/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8]/90 via-transparent to-[#FAFAF8]" />
      </div>

      {/* Background Decorative Gold Accents */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-[#14B8A6]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column with Sleek Glass & Image Background */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left p-6 sm:p-8 sm:p-10 rounded-[28px] bg-white/90 backdrop-blur-md border border-white/90 shadow-luxury relative overflow-hidden group"
          >
            {/* Rich Text Background Image Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.22] mix-blend-multiply group-hover:opacity-[0.28] transition-opacity duration-700">
              <img 
                src={heroSalonImg} 
                alt="Salon Texture" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/85 to-amber-50/50 z-0 pointer-events-none" />

            <div className="relative z-10 space-y-6 w-full">
              {/* Google Rating Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#D4AF37]/40 shadow-xs text-xs font-medium text-gray-800">
                <span className="flex items-center gap-1 text-[#D4AF37] font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  {SALON_INFO.rating}
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-600">400+ 5-Star Reviews on Google</span>
                <span className="text-emerald-600 font-semibold text-[10px] uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Verified
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <span className="text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-[#D4AF37]">
                  Smart N Shiny • Vaishali Nagar, Jaipur
                </span>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-[1.15] tracking-tight">
                  Where Beauty Meets <span className="italic font-normal text-gold-gradient font-serif">Perfection.</span>
                </h1>
              </div>

              {/* Sub-description */}
              <p className="text-gray-700 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
                Step into Jaipur’s premier salon & makeup sanctuary at Rangoli Plaza. Experience high-fashion styling, precision cuts, radiant bridal makeup, and therapeutic hair spas crafted by master artists.
              </p>

              {/* Highlights Chips */}
              <div className="flex flex-wrap items-center gap-3 pt-1 pb-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-800 bg-white/90 px-3 py-1.5 rounded-full border border-gray-200/80 shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Dyson & L'Oréal Certified</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-800 bg-white/90 px-3 py-1.5 rounded-full border border-gray-200/80 shadow-2xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Autoclave Sanitized</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-800 bg-white/90 px-3 py-1.5 rounded-full border border-gray-200/80 shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>Near Rangoli Garden</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
                <button
                  onClick={onOpenBooking}
                  className="bg-[#0F172A] hover:bg-[#1E293B] text-white px-8 py-4 rounded-luxury text-sm font-semibold tracking-wide border border-[#D4AF37]/60 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 group/btn"
                  id="hero-book-appointment-btn"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF37] group-hover/btn:rotate-12 transition-transform" />
                  <span>Book Appointment</span>
                </button>

                <a
                  href={SALON_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300 px-7 py-4 rounded-luxury text-sm font-semibold tracking-wide shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group/wa"
                  id="hero-whatsapp-btn"
                >
                  <WhatsAppIcon className="w-5 h-5 text-emerald-600 group-hover/wa:scale-110 transition-transform" />
                  <span>WhatsApp Now</span>
                </a>
              </div>

              {/* Location quick snippet */}
              <p className="text-xs text-gray-500 flex items-center gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>Rangoli Plaza, Maharana Pratap Road, Vaishali Nagar, Jaipur</span>
              </p>
            </div>
          </motion.div>

          {/* Right Image Feature with Luxury Framing */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glowing Border Frame */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#D4AF37] via-[#14B8A6] to-[#0F172A] rounded-[26px] opacity-30 blur-md" />
              
              <div className="relative bg-white p-3 rounded-[24px] shadow-2xl border border-gray-200/80">
                <div className="relative overflow-hidden rounded-[18px] aspect-[4/3] sm:aspect-[14/11]">
                  <img
                    src={heroSalonImg}
                    alt="Smart N Shiny Salon Interior Jaipur"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle Dark Gradient Overlay at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-xs text-[#D4AF37] uppercase tracking-widest font-semibold">
                      State of the art
                    </span>
                    <h3 className="font-heading text-lg font-bold text-white">
                      Vaishali Nagar Studio & Styling Bays
                    </h3>
                  </div>
                </div>

                {/* Floating Rating Card Badge */}
                <div className="absolute -bottom-5 -left-4 bg-white/95 backdrop-blur-md p-3.5 rounded-luxury shadow-xl border border-gray-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0F172A] text-[#D4AF37] flex items-center justify-center font-bold text-sm">
                    4.9★
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-gray-900">400+ Reviews</p>
                    <p className="text-[10px] text-gray-500">Google Verified Salon</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 sm:mt-20 flex flex-col items-center justify-center text-gray-400 gap-2"
        >
          <a href="#services" className="flex flex-col items-center group text-xs text-gray-500 hover:text-[#0F172A] transition-colors" id="hero-scroll-indicator">
            <span className="uppercase tracking-widest text-[10px] font-medium mb-1">Explore Services</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-[#D4AF37]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
