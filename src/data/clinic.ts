import {
  Clock,
  Crown,
  HeartPulse,
  ShieldCheck,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';

/**
 * Verified clinic data — from the clinic's public Google Maps listing
 * (Apify Run 2, dataset gYuCMlKPQ61UHEGDy). Do not add claims here
 * that are not on that listing.
 */
export const clinic = {
  name: 'Khan Dental Clinic',
  branch: 'Badda Branch',
  area: 'Badda (Gulshan border), Dhaka',
  street: 'Kha-154/2, Dhaka 1212',
  city: 'Dhaka 1212, Bangladesh',
  phoneDisplay: '+880 1921-553385',
  phoneHref: 'tel:+8801921553385',
  whatsappNumber: '8801921553385',
  rating: '4.9',
  reviews: '437',
  hours: 'Open 24 hours, every day',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Khan%20Dental%20Clinic%20(Badda%20Branch)&query_place_id=ChIJOaRCGfXHVTcR8HXUzyVW5OY',
  mapEmbedUrl: 'https://www.google.com/maps?q=23.7767366,90.4239653&z=16&output=embed',
  coords: { lat: 23.7767366, lng: 90.4239653 },
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${clinic.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Stethoscope,
    title: 'Check-ups & X-rays',
    description: 'A full mouth check, a clear explanation, and X-rays on site so you know exactly where you stand.',
  },
  {
    icon: Sparkles,
    title: 'Scaling & polishing',
    description: 'Remove plaque, tartar and stains in one visit. Leaves your teeth clean and your breath fresh.',
  },
  {
    icon: ShieldCheck,
    title: 'Fillings & root canal',
    description: 'Stop pain and save the tooth. Tooth-coloured fillings and root canal treatment done with care.',
  },
  {
    icon: Smile,
    title: 'Braces & aligners',
    description: 'Straighten crowded or gapped teeth. Options for teens and adults, with a plan you can see first.',
  },
  {
    icon: Crown,
    title: 'Implants & crowns',
    description: 'Replace missing teeth with implants, bridges and crowns matched to the shade of your smile.',
  },
  {
    icon: Siren,
    title: '24-hour emergency care',
    description: 'Sudden toothache, swelling or a broken tooth? Call the clinic any time, day or night.',
  },
];

export interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const reasons: Reason[] = [
  {
    icon: Clock,
    title: 'Open 24 hours',
    description: 'Early morning, late night or Eid day — the clinic line answers around the clock.',
  },
  {
    icon: HeartPulse,
    title: 'Emergency-ready',
    description: 'Toothache and swelling do not keep office hours. Walk in or call any time.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear treatment plans',
    description: 'You hear what is needed, what it costs and how long it takes — before work starts.',
  },
  {
    icon: Smile,
    title: 'Gentle, calm care',
    description: 'A quiet chair-side manner for nervous patients, children and seniors alike.',
  },
];
