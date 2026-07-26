import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, CheckCircle, MessageSquare, Sparkles } from 'lucide-react';
import { SERVICES, SALON_INFO } from '../data/salonData';
import { BookingFormData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  preSelectedService?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  preSelectedService,
  onClose,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    serviceId: '',
    serviceTitle: preSelectedService || SERVICES[0].title,
    specialist: 'Any Senior Stylist',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '11:00 AM',
    clientName: '',
    phone: '',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preSelectedService) {
      setFormData(prev => ({ ...prev, serviceTitle: preSelectedService }));
    }
  }, [preSelectedService]);

  if (!isOpen) return null;

  const timeSlots = [
    '10:30 AM', '11:30 AM', '01:00 PM', '02:30 PM',
    '04:00 PM', '05:30 PM', '07:00 PM'
  ];

  const specialists = [
    'Any Senior Stylist',
    'Master Hair Artist',
    'Bridal Makeup Specialist',
    'Skin & Hydrafacial Expert',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName || !formData.phone) return;
    setIsSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const text = `Hello Smart N Shiny Salon! I would like to confirm my appointment:\n\n` +
      `👤 Name: ${formData.clientName}\n` +
      `📞 Phone: ${formData.phone}\n` +
      `💇 Service: ${formData.serviceTitle}\n` +
      `📅 Date: ${formData.date}\n` +
      `⏰ Time Slot: ${formData.timeSlot}\n` +
      `✨ Specialist: ${formData.specialist}\n` +
      (formData.notes ? `📝 Notes: ${formData.notes}\n\n` : '\n') +
      `Location: Rangoli Plaza, Vaishali Nagar, Jaipur.`;

    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all animate-in fade-in duration-300">
      <div className="bg-white rounded-[24px] max-w-xl w-full max-h-[90vh] overflow-y-auto border border-[#D4AF37]/30 shadow-2xl relative text-gray-900">
        
        {/* Header */}
        <div className="bg-[#0F172A] text-white p-6 rounded-t-[24px] flex items-center justify-between relative border-b border-[#D4AF37]/30">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart N Shiny Jaipur</span>
            </div>
            <h3 className="font-heading text-2xl font-bold">
              {isSubmitted ? 'Appointment Reserved!' : 'Book VIP Appointment'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            id="booking-modal-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Select Service
                </label>
                <select
                  value={formData.serviceTitle}
                  onChange={(e) => setFormData({ ...formData, serviceTitle: e.target.value })}
                  className="w-full bg-[#FAFAF8] border border-gray-300 rounded-luxury px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  id="booking-service-select"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title} ({s.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* Specialist Preference */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Preferred Specialist
                </label>
                <select
                  value={formData.specialist}
                  onChange={(e) => setFormData({ ...formData, specialist: e.target.value })}
                  className="w-full bg-[#FAFAF8] border border-gray-300 rounded-luxury px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                  id="booking-specialist-select"
                >
                  {specialists.map((spec, i) => (
                    <option key={i} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#FAFAF8] border border-gray-300 rounded-luxury px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                    required
                    id="booking-date-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Time Slot
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full bg-[#FAFAF8] border border-gray-300 rounded-luxury px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                    id="booking-timeslot-select"
                  >
                    {timeSlots.map((slot, i) => (
                      <option key={i} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Client Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Ananya Sharma"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full bg-[#FAFAF8] border border-gray-300 rounded-luxury px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                    required
                    id="booking-name-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#FAFAF8] border border-gray-300 rounded-luxury px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-[#D4AF37] focus:outline-none"
                    required
                    id="booking-phone-input"
                  />
                </div>
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Special Instructions / Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any hair/skin preferences or questions..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-[#FAFAF8] border border-gray-300 rounded-luxury px-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-[#D4AF37] focus:outline-none resize-none"
                  id="booking-notes-input"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#0F172A] hover:bg-[#1E293B] text-white py-4 rounded-luxury font-bold text-sm tracking-wide border border-[#D4AF37]/60 shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                id="booking-submit-btn"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>Confirm Reservation</span>
              </button>

            </form>
          ) : (
            /* Confirmation State */
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-300">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <h4 className="font-heading text-2xl font-bold text-gray-900 mb-1">
                  Thank You, {formData.clientName}!
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm max-w-md mx-auto">
                  Your appointment request for <strong className="text-gray-900">{formData.serviceTitle}</strong> on <strong className="text-gray-900">{formData.date} at {formData.timeSlot}</strong> has been created.
                </p>
              </div>

              {/* Appointment Card Preview */}
              <div className="bg-[#FAFAF8] border border-gray-200 rounded-luxury p-5 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between border-b border-gray-200 pb-2 font-semibold">
                  <span>Location:</span>
                  <span className="text-gray-800">Rangoli Plaza, Vaishali Nagar, Jaipur</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Service:</span>
                  <span className="font-semibold text-gray-900">{formData.serviceTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Specialist:</span>
                  <span className="font-semibold text-gray-900">{formData.specialist}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time Slot:</span>
                  <span className="font-semibold text-gray-900">{formData.timeSlot}, {formData.date}</span>
                </div>
              </div>

              {/* WhatsApp Action Button */}
              <div className="space-y-3 pt-2">
                <a
                  href={generateWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-luxury font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
                  id="booking-whatsapp-confirm-btn"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Send Confirmation to WhatsApp (+91 93526 03240)</span>
                </a>

                <button
                  onClick={onClose}
                  className="text-xs text-gray-500 hover:text-gray-800 font-medium py-2"
                  id="booking-done-btn"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
