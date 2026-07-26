import { ServiceItem, ReviewItem, GalleryItem } from '../types';

import heroSalonImg from '../assets/images/hero_salon_1785073592692.jpg';
import hairStylingImg from '../assets/images/hair_styling_1785073604486.jpg';
import bridalMakeupImg from '../assets/images/bridal_makeup_1785073617682.jpg';
import hairSpaImg from '../assets/images/hair_spa_treatment_1785073630413.jpg';
import skincareImg from '../assets/images/facial_skincare_1785073644990.jpg';

export const SALON_INFO = {
  name: "Smart N Shiny",
  tagline: "Where Beauty Meets Perfection",
  category: "Premium Salon & Makeup Studio",
  address: "Rangoli Plaza, Maharana Pratap Road, Near Rangoli Garden, Vaishali Nagar, Jaipur, Rajasthan 302021",
  phone: "+91 93526 03240",
  rawPhone: "919352603240",
  whatsappNumber: "919352603240",
  whatsappLink: "https://wa.me/919352603240?text=Hello%20Smart%20N%20Shiny%20Salon,%20I%20would%20like%20to%20book%20an%20appointment.",
  googleMapsUrl: "https://maps.google.com/?q=Smart+N+Shiny+Salon+Rangoli+Plaza+Vaishali+Nagar+Jaipur",
  instagramUrl: "https://instagram.com/smartnshinyjaipur",
  rating: 4.9,
  reviewCount: 428,
  openingHours: [
    { days: "Monday - Sunday", time: "10:00 AM - 08:30 PM" },
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'haircut',
    title: 'Precision Haircut & Styling',
    category: 'hair',
    description: 'Bespoke hair design tailored to your facial symmetry, hair texture, and personal aesthetic using Dyson professional tools.',
    duration: '45 mins',
    highlights: ['Scalp Assessment', 'Styling Consultation', 'Blowout Finish', 'Serum Touchup'],
    image: hairStylingImg,
    isPopular: true
  },
  {
    id: 'hair-spa',
    title: 'Therapeutic Hair Spa',
    category: 'hair',
    description: 'Deep nourishment treatment infused with organic botanical oils, soothing steam, and pressure-point scalp therapy.',
    duration: '60 mins',
    highlights: ['Scalp Detox', 'Argan Oil Steam Infusion', 'Neck & Shoulder Massage', 'Gloss Shine Finish'],
    image: hairSpaImg,
    isPopular: true
  },
  {
    id: 'hair-color',
    title: 'Global Hair Color & Balayage',
    category: 'hair',
    description: 'Ammonia-free, rich dimension colors from L’Oréal Professionnel & Olaplex bond repair protection.',
    duration: '120 mins',
    highlights: ['Custom Color Matching', 'Olaplex Bond Protection', 'Gloss Lock Therapy', 'UV Shield Blowdry'],
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000',
    isPopular: true
  },
  {
    id: 'bridals',
    title: 'Signature Bridal Makeup',
    category: 'makeup',
    description: 'HD Airbrush bridal radiance crafted by master celebrity artists for long-lasting perfection on your dream day.',
    duration: '180 mins',
    highlights: ['HD Airbrush Makeup', 'Pre-Bridal Skin Prep', 'Lash & Hair Styling', 'Draping & Setting'],
    image: bridalMakeupImg,
    isPopular: true
  },
  {
    id: 'facials',
    title: 'Hydra-Glow Facial Therapy',
    category: 'skin',
    description: 'Medical-grade oxygen hydration and deep pore cleansing for an instant luminous skin transformation.',
    duration: '75 mins',
    highlights: ['Deep Exfoliation', 'Hyaluronic Acid Infusion', 'LED Light Therapy', 'Chilled Rose Quartz Roller'],
    image: skincareImg,
    isPopular: true
  },
  {
    id: 'skincare',
    title: 'Aveda Botanical Skin Polish',
    category: 'skin',
    description: 'Organic gentle skin refining treatment that restores elasticity, evens skin tone, and reverses environmental dullness.',
    duration: '60 mins',
    highlights: ['Pure Plant Extracts', 'Micro-Dermabrasion Polish', 'Detox Mask', 'SPF Barrier Coating'],
    image: 'https://images.unsplash.com/photo-1512290900673-70020041198f?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'beard-grooming',
    title: 'Executive Beard Sculpting & Spa',
    category: 'grooming',
    description: 'Razor-sharp beard contouring with hot towel infusion, organic beard oil treatment, and razor precision finishing.',
    duration: '35 mins',
    highlights: ['Hot Towel Steam', 'Organic Conditioning Oil', 'Precision Blade Shaping', 'Cooling Balm Massage'],
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'kids-haircut',
    title: 'Gentle Junior Haircut',
    category: 'hair',
    description: 'Friendly, patient styling experience designed specifically for young ones in a clean, welcoming environment.',
    duration: '30 mins',
    highlights: ['Gentle Organic Shampoo', 'Kid-friendly Stylists', 'Fun Styling Gel', 'Complimentary Treat'],
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'massage',
    title: 'Aromatherapy Stress Release Massage',
    category: 'spa',
    description: 'Deep tissue & Swedish massage techniques with essential oils to melt away tension and revitalize your energy.',
    duration: '60 mins',
    highlights: ['Custom Essential Oils', 'Acupressure Healing', 'Warm Herbal Compress', 'Relaxation Lounge Access'],
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'pedicure',
    title: 'Luxury Organic Pedicure',
    category: 'spa',
    description: 'Indulgent foot soak with Dead Sea salts, exfoliation scrub, cuticle care, deep heel softening, and massage.',
    duration: '50 mins',
    highlights: ['Dead Sea Mineral Soak', 'Pumice Heel Polish', 'Hydrating Paraffin Booties', 'Gloss Gel Polish'],
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'manicure',
    title: 'Rose Petal Velvet Manicure',
    category: 'spa',
    description: 'Gentle nail shaping, cuticles rejuvenation, essential oil hand massage, and ultra-durable luxury polish.',
    duration: '40 mins',
    highlights: ['Warm Rose Water Soak', 'Botanical Scrub', 'Cuticle Elixir', 'Chip-resistant Polish'],
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=1000'
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Sparkles',
    title: 'Expert Master Stylists',
    description: 'Internationally trained hair and makeup artisans with over 10+ years of high-end experience in Vaishali Nagar, Jaipur.'
  },
  {
    icon: 'ShieldCheck',
    title: '100% Premium Products',
    description: 'Exclusive use of world-class, authentic salon brands including Dyson, L’Oréal Professionnel, Kérastase, and MAC Cosmetics.'
  },
  {
    icon: 'Sanitizer',
    title: 'Hygienic Environment',
    description: 'Hospital-grade autoclaved tool sterilization, single-use capes, and immaculate sanitized private styling stations.'
  },
  {
    icon: 'Star',
    title: '400+ Happy Clients',
    description: 'Rated 4.9★ on Google with over 400 five-star verified reviews from top Jaipur residents and brides.'
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    authorName: 'Priya Sharma',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewText: 'Smart N Shiny is hands down the best luxury salon in Vaishali Nagar! I booked my bridal makeup and pre-bridal packages here. The makeup was flawess, glowy, and lasted all night. Highly professional team!',
    serviceReceived: 'Bridal Makeup & Skin Care',
    isVerifiedGoogle: true
  },
  {
    id: 'rev-2',
    authorName: 'Rohan Mehta',
    rating: 5,
    timeAgo: '1 month ago',
    reviewText: 'Exceptional haircut and beard sculpting experience. The attention to detail, cleanliness of Rangoli Plaza branch, and polite staff make this my go-to salon in Jaipur.',
    serviceReceived: 'Haircut & Beard Grooming',
    isVerifiedGoogle: true
  },
  {
    id: 'rev-3',
    authorName: 'Ananya Rathore',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewText: 'Got a balayage hair color and therapeutic hair spa done here. The color outcome was exactly what I showed in references. Very polite staff and luxury ambiance!',
    serviceReceived: 'Balayage Color & Hair Spa',
    isVerifiedGoogle: true
  },
  {
    id: 'rev-4',
    authorName: 'Dr. Vikrant Khandelwal',
    rating: 5,
    timeAgo: '2 months ago',
    reviewText: 'Super hygienic salon with state-of-the-art equipment. Took my family here for haircuts and facial therapy. Truly top tier service near Rangoli Garden.',
    serviceReceived: 'Family Haircut & Hydrafacial',
    isVerifiedGoogle: true
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Chic Hair Design & Gloss Finish',
    category: 'hair',
    image: hairStylingImg,
    caption: 'Precision styling tailored for effortless luxury.'
  },
  {
    id: 'gal-2',
    title: 'Royal Bridal Transformations',
    category: 'makeup',
    image: bridalMakeupImg,
    caption: 'HD airbrush finish for timeless bridal beauty.'
  },
  {
    id: 'gal-3',
    title: 'Relaxing Botanical Hair Spa Basin',
    category: 'hair',
    image: hairSpaImg,
    caption: 'Aromatic head spa basin designed for ultimate tranquility.'
  },
  {
    id: 'gal-4',
    title: 'Hydra-Glow Facial Sanctuary',
    category: 'skin',
    image: skincareImg,
    caption: 'Oxygenated facial glow therapy in serene comfort.'
  },
  {
    id: 'gal-5',
    title: 'Salon Architectural Lighting & Styling Bays',
    category: 'interior',
    image: heroSalonImg,
    caption: 'Sleek Dyson styling stations in Vaishali Nagar.'
  },
  {
    id: 'gal-6',
    title: 'Dimensional Balayage & Toning',
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000',
    caption: 'Seamless dimensional highlights using premium gloss.'
  }
];
