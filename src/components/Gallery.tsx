import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/salonData';
import { GalleryItem } from '../types';
import { LightboxModal } from './LightboxModal';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'hair', label: 'Hair Styling' },
    { id: 'makeup', label: 'Bridal Makeup' },
    { id: 'skin', label: 'Skin & Facial' },
    { id: 'interior', label: 'Studio Interior' },
  ];

  const filteredGallery = activeCategory === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  const handleNavigate = (direction: 'next' | 'prev') => {
    if (!selectedImage) return;
    const currentIndex = filteredGallery.findIndex(item => item.id === selectedImage.id);
    let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex < 0) nextIndex = filteredGallery.length - 1;
    if (nextIndex >= filteredGallery.length) nextIndex = 0;
    setSelectedImage(filteredGallery[nextIndex]);
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
            Visual Excellence
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
            Our Luxury Gallery
          </h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Explore authentic transformations, high-fashion styling, and the serene ambiance of Smart N Shiny Jaipur.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#0F172A] text-[#D4AF37] shadow-md border border-[#D4AF37]/40'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
              id={`gallery-filter-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setSelectedImage(item)}
              className="relative group rounded-luxury overflow-hidden bg-gray-900 border border-gray-200/80 shadow-luxury cursor-pointer aspect-[4/3]"
              id={`gallery-item-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between text-white">
                <div className="flex justify-end">
                  <span className="p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                    <Maximize2 className="w-4 h-4 text-[#D4AF37]" />
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-xs line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={!!selectedImage}
        activeItem={selectedImage}
        items={filteredGallery}
        onClose={() => setSelectedImage(null)}
        onNavigate={handleNavigate}
      />
    </section>
  );
};
