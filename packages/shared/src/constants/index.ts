import { AvailabilityStatus, PillarType } from '../types';

export const BUSINESS_PILLARS: Record<
  PillarType,
  {
    id: PillarType;
    title: string;
    shortTitle: string;
    slug: string;
    description: string;
    iconName: string;
    gradient: string;
  }
> = {
  SOFTWARE_DIGITAL: {
    id: 'SOFTWARE_DIGITAL',
    title: 'Software & Digital Solutions',
    shortTitle: 'Software & Web',
    slug: 'software-digital',
    description:
      'Custom web development, business software solutions, responsive applications, and digital systems built for modern enterprises.',
    iconName: 'Code2',
    gradient: 'from-zinc-900 to-zinc-700',
  },
  IT_INFRASTRUCTURE: {
    id: 'IT_INFRASTRUCTURE',
    title: 'IT Infrastructure & Support',
    shortTitle: 'IT Infrastructure',
    slug: 'it-infrastructure',
    description:
      'Comprehensive computer and laptop repair, enterprise networking, hardware maintenance, and rapid on-site troubleshooting in Viramgam.',
    iconName: 'Server',
    gradient: 'from-zinc-800 to-zinc-600',
  },
  COMPUTER_SALES: {
    id: 'COMPUTER_SALES',
    title: 'Computer Sales & Products',
    shortTitle: 'Hardware Sales',
    slug: 'computer-sales',
    description:
      'Brand new and certified desktop PCs, laptops, high-speed SSDs, RAM upgrades, printers, and genuine IT accessories.',
    iconName: 'Laptop',
    gradient: 'from-zinc-900 to-zinc-700',
  },
  SECURITY_CCTV: {
    id: 'SECURITY_CCTV',
    title: 'Security & CCTV Surveillance',
    shortTitle: 'CCTV & Security',
    slug: 'security-cctv',
    description:
      'HD and 4K IP CCTV surveillance systems, DVR/NVR setup, remote mobile view streaming, perimeter security, and regular AMC maintenance.',
    iconName: 'ShieldCheck',
    gradient: 'from-zinc-800 to-zinc-600',
  },
};

export const AVAILABILITY_STATUS_LABELS: Record<
  AvailabilityStatus,
  {
    label: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
  }
> = {
  IN_STOCK: {
    label: 'In Stock',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
  },
  AVAILABLE_ON_REQUEST: {
    label: 'Available on Request',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
  },
  OUT_OF_STOCK: {
    label: 'Out of Stock',
    bgClass: 'bg-rose-50',
    textClass: 'text-rose-700',
    borderClass: 'border-rose-200',
  },
  DISCONTINUED: {
    label: 'Discontinued',
    bgClass: 'bg-zinc-100',
    textClass: 'text-zinc-500',
    borderClass: 'border-zinc-200',
  },
};

export const DEFAULT_BUSINESS_SETTINGS = {
  businessName: 'Digitek Solutions',
  tagline: 'Reliable IT Infrastructure, Hardware Sales & Security Systems',
  aboutUsContent:
    'Digitek Solutions is Viramgam’s premier IT services, computer hardware, and security surveillance provider. We deliver enterprise-grade digital development, precision repair, and modern CCTV infrastructure tailored for local businesses and modern enterprises.',
  missionStatement:
    'To empower businesses and individuals with robust, cost-effective computing technology, reliable security infrastructure, and dependable technical support.',
  phonePrimary: '+91 79843 48018',
  whatsappNumber: '917984348018',
  emailPrimary: 'contact@digiteksolutions.in',
  address: {
    street: 'Station Road, Near Bus Stand',
    city: 'Viramgam',
    state: 'Gujarat',
    postalCode: '382150',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Viramgam%20Gujarat&t=&z=14&ie=UTF8&iwloc=&output=embed',
    googleMapsLink: 'https://maps.google.com/?q=Viramgam+Gujarat',
  },
  businessHours: 'Monday – Saturday: 9:00 AM – 8:00 PM (Sunday Closed)',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
  },
};

/**
 * Generate a clean WhatsApp deep link pre-filled with an enquiry message
 */
export function generateWhatsAppLink(
  rawPhone: string,
  message: string
): string {
  const sanitizedPhone = rawPhone.replace(/\D/g, '');
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${sanitizedPhone}?text=${encodedMsg}`;
}

/**
 * Formats a numeric price into INR currency format (e.g. ₹24,999)
 */
export function formatINR(price?: number | null): string {
  if (price === undefined || price === null) {
    return 'Contact for Price';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Calculates discount percentage given selling price and original price, or returns explicit percentage.
 */
export function calculateDiscountPercentage(
  sellingPrice?: number | null,
  originalPrice?: number | null,
  explicitDiscount?: number | null
): number | null {
  if (explicitDiscount !== undefined && explicitDiscount !== null && explicitDiscount > 0) {
    return Math.round(explicitDiscount);
  }
  if (
    sellingPrice !== undefined &&
    sellingPrice !== null &&
    originalPrice !== undefined &&
    originalPrice !== null &&
    originalPrice > sellingPrice
  ) {
    const diff = originalPrice - sellingPrice;
    return Math.round((diff / originalPrice) * 100);
  }
  return null;
}
