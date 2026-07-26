import React from 'react';
import { motion } from 'motion/react';
import { Star, CheckCircle, ExternalLink } from 'lucide-react';
import { REVIEWS, SALON_INFO } from '../data/salonData';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FAFAF8] relative border-t border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Google Badge */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
            <span className="flex items-center gap-1 text-[#D4AF37] font-bold text-sm">
              <Star className="w-4 h-4 fill-[#D4AF37]" />
              {SALON_INFO.rating} / 5.0
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-xs text-gray-700 font-medium">400+ Client Ratings on Google</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] tracking-tight">
            Client Love & Reviews
          </h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Read authentic feedback from Jaipur residents, brides, and gentlemen who trust Smart N Shiny for their personal styling.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-luxury p-8 border border-gray-200/80 shadow-luxury flex flex-col justify-between space-y-6 relative hover:border-[#D4AF37]/50 transition-colors"
            >
              <div className="space-y-4">
                {/* Rating Stars & Time */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{rev.timeAgo}</span>
                </div>

                {/* Review Content */}
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed italic">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Author & Service Footer */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0F172A] text-[#D4AF37] font-bold text-sm flex items-center justify-center border border-[#D4AF37]/30">
                    {rev.authorName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                      {rev.authorName}
                      {rev.isVerifiedGoogle && (
                        <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-500/10" title="Google Verified Review" />
                      )}
                    </h4>
                    <span className="text-xs text-[#D4AF37] font-medium">{rev.serviceReceived}</span>
                  </div>
                </div>

                <span className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase bg-gray-50 px-2 py-1 rounded border border-gray-200">
                  Google Review
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Link to Google Reviews */}
        <div className="text-center">
          <a
            href={SALON_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-[#D4AF37] bg-white px-6 py-3 rounded-full border border-gray-300 hover:border-[#D4AF37] shadow-sm hover:shadow-md transition-all duration-300"
            id="read-google-reviews-btn"
          >
            <span>Read All 400+ Reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
          </a>
        </div>

      </div>
    </section>
  );
};
