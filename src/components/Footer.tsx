import React from 'react';
import { MapPin, Phone, Instagram, Clock, ExternalLink, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  return (
    <footer id="location" className="bg-[#0B1120] text-white pt-16 pb-12 border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-gray-800">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#0F172A] border border-[#D4AF37] flex items-center justify-center">
                <span className="font-heading font-bold text-lg text-[#D4AF37]">S</span>
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight text-white">
                Smart N Shiny<span className="text-[#D4AF37]">.</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Jaipur’s premier luxury salon & makeup studio. Committed to artistry, immaculate hygiene, and personal aesthetic transformation.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold">
              <Star className="w-4 h-4 fill-[#D4AF37]" />
              <span>4.9★ Rated on Google (400+ Verified Reviews)</span>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#0F172A] flex items-center justify-center transition-all duration-300"
                title="Follow on Instagram"
                id="footer-instagram-link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SALON_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center transition-all duration-300"
                title="Chat on WhatsApp"
                id="footer-whatsapp-icon-link"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Contact & Address (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-heading text-lg font-bold text-[#D4AF37]">
              Visit Our Studio
            </h3>

            <ul className="space-y-3 text-xs sm:text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>
                  <strong>Rangoli Plaza</strong>, Maharana Pratap Road, Near Rangoli Garden, Vaishali Nagar, Jaipur, Rajasthan 302021
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`tel:${SALON_INFO.rawPhone}`} className="hover:text-[#D4AF37] transition-colors" id="footer-phone-link">
                  {SALON_INFO.phone}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Opening Hours:</p>
                  <p className="text-gray-400 text-xs">Monday – Sunday: 10:00 AM – 8:30 PM</p>
                </div>
              </li>
            </ul>

            <a
              href={SALON_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:underline pt-1"
              id="footer-google-maps-link"
            >
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Google Maps Location Preview (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-heading text-lg font-bold text-[#D4AF37]">
              Location Map
            </h3>
            <div className="w-full h-44 rounded-luxury overflow-hidden border border-gray-800 bg-gray-900 relative group">
              <iframe
                title="Smart N Shiny Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.102!2d75.735!3d26.89!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4bc44444444%3A0x123456789!2sRangoli%20Garden%20Vaishali%20Nagar%20Jaipur!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity text-white font-semibold text-xs gap-1.5"
                id="map-overlay-link"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Smart N Shiny Luxury Salon. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-gray-400">Rangoli Plaza • Vaishali Nagar • Jaipur</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
