import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxModalProps {
  isOpen: boolean;
  activeItem: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (direction: 'next' | 'prev') => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  activeItem,
  items,
  onClose,
  onNavigate,
}) => {
  if (!isOpen || !activeItem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 transition-all">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
        aria-label="Close Lightbox"
        id="lightbox-close-btn"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Button */}
      <button
        onClick={() => onNavigate('prev')}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
        aria-label="Previous Image"
        id="lightbox-prev-btn"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Main Image Container */}
      <div className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center text-center p-2">
        <img
          src={activeItem.image}
          alt={activeItem.title}
          referrerPolicy="no-referrer"
          className="max-h-[72vh] max-w-full object-contain rounded-luxury border border-white/10 shadow-2xl animate-in zoom-in-95 duration-300"
        />
        <div className="mt-4 text-white space-y-1 max-w-xl">
          <h3 className="font-heading text-xl font-bold text-[#D4AF37]">
            {activeItem.title}
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm">
            {activeItem.caption}
          </p>
        </div>
      </div>

      {/* Next Button */}
      <button
        onClick={() => onNavigate('next')}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
        aria-label="Next Image"
        id="lightbox-next-btn"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};
