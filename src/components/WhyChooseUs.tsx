import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ShieldCheck, HeartHandshake, Star } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/salonData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (title: string) => {
    if (title.includes('Stylists')) return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
    if (title.includes('Products')) return <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />;
    if (title.includes('Hygienic')) return <HeartHandshake className="w-6 h-6 text-[#D4AF37]" />;
    return <Star className="w-6 h-6 text-[#D4AF37] fill-[#D4AF37]" />;
  };

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Decorative Gold Radial Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#14B8A6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
            Unmatched Luxury & Standards
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Why Choose Smart N Shiny
          </h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            We hold ourselves to the highest standards of art, hygiene, and client satisfaction in Vaishali Nagar, Jaipur.
          </p>
        </div>

        {/* 4 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-dark rounded-luxury p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col items-start space-y-4 group hover:-translate-y-1 shadow-2xl"
            >
              {/* Icon Holder with Gold Ring */}
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-[#D4AF37]/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#D4AF37]/10 transition-all">
                {getIcon(item.title)}
              </div>

              <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                {item.title}
              </h3>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
