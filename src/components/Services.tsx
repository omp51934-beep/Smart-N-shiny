import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, CheckCircle, ArrowRight, Scissors, Sparkles, Heart, Crown, Smile, ShieldAlert } from 'lucide-react';
import { SERVICES } from '../data/salonData';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hair' | 'skin' | 'makeup' | 'grooming' | 'spa'>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'hair', label: 'Hair & Styling' },
    { id: 'skin', label: 'Facials & Skincare' },
    { id: 'makeup', label: 'Bridal & Makeup' },
    { id: 'grooming', label: 'Beard & Grooming' },
    { id: 'spa', label: 'Spa, Mani & Pedi' },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
            World-Class Care
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
            Our Signature Services
          </h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Every treatment is customized using internationally acclaimed products and Dyson styling technology for exceptional, radiant results.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#0F172A] text-[#D4AF37] shadow-md border border-[#D4AF37]/50'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
              id={`service-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-luxury border border-gray-200/80 overflow-hidden shadow-luxury shadow-luxury-hover flex flex-col group relative"
            >
              {/* Popular Badge */}
              {service.isPopular && (
                <div className="absolute top-4 right-4 z-10 bg-[#0F172A]/90 text-[#D4AF37] text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full border border-[#D4AF37]/40 backdrop-blur-md shadow-sm">
                  Most Popular
                </div>
              )}

              {/* Service Thumbnail */}
              <div className="relative h-52 overflow-hidden bg-gray-100">
                <img
                  src={service.image}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                
                {/* Duration Badge */}
                <div className="absolute bottom-3 left-4 bg-white/90 backdrop-blur-md text-gray-900 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#D4AF37]" />
                  <span>{service.duration}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#0F172A] group-hover:text-[#D4AF37] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Highlights List */}
                  <div className="space-y-1.5 mb-6 pt-2 border-t border-gray-100">
                    {service.highlights.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Booking Button */}
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full mt-auto bg-[#FAFAF8] hover:bg-[#0F172A] text-[#0F172A] hover:text-white py-3 rounded-luxury border border-gray-300 hover:border-[#D4AF37] text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  id={`book-service-${service.id}`}
                >
                  <span>Book This Service</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
