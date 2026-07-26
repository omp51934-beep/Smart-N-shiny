export interface ServiceItem {
  id: string;
  title: string;
  category: 'hair' | 'skin' | 'makeup' | 'grooming' | 'spa';
  description: string;
  duration: string;
  highlights: string[];
  image: string;
  isPopular?: boolean;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  timeAgo: string;
  reviewText: string;
  serviceReceived: string;
  isVerifiedGoogle: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'hair' | 'makeup' | 'skin' | 'interior';
  image: string;
  caption: string;
}

export interface BookingFormData {
  serviceId: string;
  serviceTitle: string;
  specialist: string;
  date: string;
  timeSlot: string;
  clientName: string;
  phone: string;
  notes: string;
}
