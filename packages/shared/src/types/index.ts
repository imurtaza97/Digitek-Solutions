export type PillarType =
  | 'SOFTWARE_DIGITAL'
  | 'IT_INFRASTRUCTURE'
  | 'COMPUTER_SALES'
  | 'SECURITY_CCTV';

export type CategoryType = 'SERVICE' | 'PROJECT' | 'PRODUCT';

export type AvailabilityStatus =
  | 'IN_STOCK'
  | 'AVAILABLE_ON_REQUEST'
  | 'OUT_OF_STOCK'
  | 'DISCONTINUED';

export type EnquiryCategory =
  | 'SERVICE_ENQUIRY'
  | 'PRODUCT_ENQUIRY'
  | 'PROJECT_SIMILAR'
  | 'CCTV_SURVEILLANCE'
  | 'GENERAL';

export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'CLOSED' | 'SPAM';

export type AdminStatus = 'ACTIVE' | 'DISABLED';

export interface ImageMedia {
  url: string;
  fileId: string;
  altText?: string;
}

export interface ProductSpecification {
  key: string;
  value: string;
}

export interface ICategory {
  _id?: string;
  name: string;
  slug: string;
  type: CategoryType;
  pillar: PillarType;
  description?: string;
  iconName?: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IService {
  _id?: string;
  title: string;
  slug: string;
  categoryId: string | ICategory;
  shortDescription: string;
  detailedDescription: string;
  coverImage: ImageMedia;
  galleryImages?: ImageMedia[];
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IProject {
  _id?: string;
  title: string;
  slug: string;
  categoryId: string | ICategory;
  shortDescription: string;
  detailedDescription: string;
  featuredImage: ImageMedia;
  galleryImages?: ImageMedia[];
  technologiesUsed: string[];
  projectUrl?: string;
  completionDate?: string | Date;
  clientLocation: string;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IProduct {
  _id?: string;
  name: string;
  slug: string;
  sku: string;
  categoryId: string | ICategory;
  shortDescription: string;
  detailedDescription?: string;
  specifications: ProductSpecification[];
  images: ImageMedia[];
  sellingPrice?: number | null;
  originalPrice?: number | null;
  discountPercentage?: number | null;
  showPricePublicly: boolean;
  availabilityStatus: AvailabilityStatus;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IBusinessSettings {
  _id?: string;
  businessName: string;
  tagline?: string;
  aboutUsContent?: string;
  missionStatement?: string;
  phonePrimary: string;
  whatsappNumber: string;
  emailPrimary?: string;
  address: {
    street?: string;
    city: string;
    state: string;
    postalCode: string;
    googleMapsEmbedUrl?: string;
    googleMapsLink?: string;
  };
  businessHours?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IEnquiry {
  _id?: string;
  customerName: string;
  contactPhone: string;
  contactEmail?: string;
  subjectCategory: EnquiryCategory;
  referenceItem?: {
    itemType?: 'SERVICE' | 'PRODUCT' | 'PROJECT' | null;
    itemName?: string;
    itemSkuOrSlug?: string;
  };
  message: string;
  status: EnquiryStatus;
  ipHash?: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IAdmin {
  _id?: string;
  fullName?: string;
  username: string;
  email: string;
  passwordHash?: string;
  status: AdminStatus;
  createdBy?: string | null;
  lastLoginAt?: string | Date;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}
