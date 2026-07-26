import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, Star, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar for Trust & Quick Contact */}
      <div className="bg-[#0F172A] text-white/90 text-xs py-2 px-4 border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-3 text-xs">
            <span className="flex items-center gap-1 text-[#D4AF37] font-medium">
              <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
              <span>{SALON_INFO.rating}</span>
              <span className="text-white/70">({SALON_INFO.reviewCount}+ Google Reviews)</span>
            </span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span className="hidden sm:flex items-center gap-1 text-white/80">
              <MapPin className="w-3 h-3 text-[#D4AF37]" />
              Rangoli Plaza, Vaishali Nagar, Jaipur
            </span>
          </div>
          <div className="flex items-center space-x-4 text-xs font-medium ml-auto">
            <a 
              href={`tel:${SALON_INFO.rawPhone}`} 
              className="hover:text-[#D4AF37] transition-colors flex items-center gap-1"
              id="topbar-call-link"
            >
              <Phone className="w-3 h-3 text-[#D4AF37]" />
              <span>{SALON_INFO.phone}</span>
            </a>
            <a 
              href={SALON_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
              id="topbar-whatsapp-link"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation Bar */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'glass-luxury py-3 shadow-luxury' 
          : 'bg-[#FAFAF8]/90 backdrop-blur-md py-4 border-b border-gray-200/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" id="navbar-logo-link">
            <div className="w-10 h-10 rounded-full bg-[#0F172A] border border-[#D4AF37]/40 flex items-center justify-center shadow-md group-hover:border-[#D4AF37] transition-colors">
              <span className="font-heading font-bold text-lg text-[#D4AF37]">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] leading-none">
                Smart N Shiny<span className="text-[#D4AF37]">.</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-gray-500 font-medium">
                Luxury Salon & Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-[#0F172A] relative py-1 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
                id={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href={`tel:${SALON_INFO.rawPhone}`}
              className="p-2.5 rounded-full border border-gray-300 text-gray-700 hover:text-[#0F172A] hover:border-[#D4AF37] hover:bg-white transition-all duration-200"
              title="Call Salon"
              id="navbar-phone-btn"
            >
              <Phone className="w-4 h-4 text-[#0F172A]" />
            </a>
            <button
              onClick={() => onOpenBooking()}
              className="bg-[#0F172A] hover:bg-[#1E293B] text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide border border-[#D4AF37]/50 shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 group"
              id="navbar-book-btn"
            >
              <Calendar className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => onOpenBooking()}
              className="bg-[#0F172A] text-[#D4AF37] p-2 rounded-full border border-[#D4AF37]/30 text-xs font-medium"
              id="mobile-nav-book-btn"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-800 hover:text-[#0F172A] focus:outline-none"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-luxury border-b border-gray-200 px-6 py-6 animate-in slide-in-from-top duration-300 shadow-xl">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-gray-800 hover:text-[#0F172A] py-1 border-b border-gray-100"
                id={`mobile-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-[#0F172A] text-white py-3 rounded-luxury font-medium text-sm flex items-center justify-center gap-2 border border-[#D4AF37]/40 shadow-md"
                id="mobile-drawer-book-btn"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                Book Appointment
              </button>
              <div className="flex gap-2">
                <a
                  href={`tel:${SALON_INFO.rawPhone}`}
                  className="flex-1 bg-white border border-gray-300 text-gray-800 py-2.5 rounded-luxury font-medium text-xs flex items-center justify-center gap-1.5"
                  id="mobile-drawer-call-btn"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0F172A]" />
                  Call Now
                </a>
                <a
                  href={SALON_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 text-white py-2.5 rounded-luxury font-medium text-xs flex items-center justify-center gap-1.5"
                  id="mobile-drawer-whatsapp-btn"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
