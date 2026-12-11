import { z } from 'zod';

export const imageMediaSchema = z.object({
  url: z.string().url('Invalid image URL'),
  fileId: z.string().min(1, 'File ID is required'),
  altText: z.string().optional(),
});

export const productSpecificationSchema = z.object({
  key: z.string().min(1, 'Specification key cannot be empty'),
  value: z.string().min(1, 'Specification value cannot be empty'),
});

export const categorySchema = z.object({
  name: z.string().min(2, 'Category name must be at least 2 characters').trim(),
  slug: z.string().min(2, 'Slug must be at least 2 characters').toLowerCase().trim(),
  type: z.enum(['SERVICE', 'PROJECT', 'PRODUCT']),
  pillar: z.enum([
    'SOFTWARE_DIGITAL',
    'IT_INFRASTRUCTURE',
    'COMPUTER_SALES',
    'SECURITY_CCTV',
  ]),
  description: z.string().max(300, 'Description too long').optional(),
  iconName: z.string().optional(),
  displayOrder: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const serviceSchema = z.object({
  title: z.string().min(2, 'Service title must be at least 2 characters').trim(),
  slug: z.string().min(2, 'Slug must be at least 2 characters').toLowerCase().trim(),
  categoryId: z.string().min(1, 'Category is required'),
  shortDescription: z
    .string()
    .min(10, 'Short description must be at least 10 characters')
    .max(250, 'Short description max length is 250 characters')
    .trim(),
  detailedDescription: z
    .string()
    .min(20, 'Detailed description must be at least 20 characters'),
  coverImage: imageMediaSchema,
  galleryImages: z.array(imageMediaSchema).optional().default([]),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  displayOrder: z.number().int().default(0),
});

export const projectSchema = z.object({
  title: z.string().min(2, 'Project title must be at least 2 characters').trim(),
  slug: z.string().min(2, 'Slug must be at least 2 characters').toLowerCase().trim(),
  categoryId: z.string().min(1, 'Category is required'),
  shortDescription: z
    .string()
    .min(10, 'Short description must be at least 10 characters')
    .max(250, 'Short description max length is 250 characters')
    .trim(),
  detailedDescription: z
    .string()
    .min(20, 'Detailed description must be at least 20 characters'),
  featuredImage: imageMediaSchema,
  galleryImages: z.array(imageMediaSchema).optional().default([]),
  technologiesUsed: z.array(z.string()).default([]),
  projectUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  completionDate: z.string().optional().or(z.date().optional()),
  clientLocation: z.string().default('Viramgam, Gujarat'),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
});

export const productSchema = z.object({
  name: z.string().min(2, 'Product name must be at least 2 characters').trim(),
  slug: z.string().min(2, 'Slug must be at least 2 characters').toLowerCase().trim(),
  sku: z.string().min(2, 'SKU must be at least 2 characters').toUpperCase().trim(),
  categoryId: z.string().min(1, 'Category is required'),
  shortDescription: z
    .string()
    .min(10, 'Short description must be at least 10 characters')
    .max(250, 'Short description max length is 250 characters')
    .trim(),
  detailedDescription: z.string().optional(),
  specifications: z.array(productSpecificationSchema).default([]),
  images: z.array(imageMediaSchema).min(1, 'At least one product image is required'),
  sellingPrice: z.number().positive().nullable().optional(),
  originalPrice: z.number().positive().nullable().optional(),
  discountPercentage: z.number().min(0).max(100).nullable().optional(),
  showPricePublicly: z.boolean().default(true),
  availabilityStatus: z.enum([
    'IN_STOCK',
    'AVAILABLE_ON_REQUEST',
    'OUT_OF_STOCK',
    'DISCONTINUED',
  ]).default('IN_STOCK'),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
});

export const businessSettingsSchema = z.object({
  businessName: z.string().min(2).default('Digitek Solutions'),
  tagline: z.string().optional(),
  aboutUsContent: z.string().optional(),
  missionStatement: z.string().optional(),
  phonePrimary: z.string().min(10, 'Valid phone number required'),
  whatsappNumber: z.string().min(10, 'Valid WhatsApp number required (e.g. 919876543210)'),
  emailPrimary: z.string().email().optional().or(z.literal('')),
  address: z.object({
    street: z.string().optional(),
    city: z.string().default('Viramgam'),
    state: z.string().default('Gujarat'),
    postalCode: z.string().default('382150'),
    googleMapsEmbedUrl: z.string().optional(),
    googleMapsLink: z.string().optional(),
  }),
  businessHours: z.string().optional(),
  socialLinks: z
    .object({
      facebook: z.string().url().optional().or(z.literal('')),
      instagram: z.string().url().optional().or(z.literal('')),
      linkedin: z.string().url().optional().or(z.literal('')),
    })
    .optional(),
});

export const enquirySubmissionSchema = z.object({
  customerName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters')
    .trim(),
  contactPhone: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(20, 'Phone number cannot exceed 20 characters')
    .trim(),
  contactEmail: z
    .string()
    .email('Invalid email address')
    .optional()
    .or(z.literal('')),
  subjectCategory: z.enum([
    'SERVICE_ENQUIRY',
    'PRODUCT_ENQUIRY',
    'PROJECT_SIMILAR',
    'CCTV_SURVEILLANCE',
    'GENERAL',
  ]),
  referenceItem: z
    .object({
      itemType: z.enum(['SERVICE', 'PRODUCT', 'PROJECT']).nullable().optional(),
      itemName: z.string().optional(),
      itemSkuOrSlug: z.string().optional(),
    })
    .optional(),
  message: z
    .string()
    .min(5, 'Message must be at least 5 characters')
    .max(1500, 'Message cannot exceed 1500 characters')
    .trim(),
  _gotcha: z.string().max(0, 'Spam detected').optional(), // Honeypot field
});

export const adminLoginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').trim(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const createAdminSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').trim(),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username cannot exceed 30 characters')
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      'Username can only contain letters, numbers, underscores, and hyphens'
    )
    .trim(),
  email: z.string().email('Please enter a valid email address').toLowerCase().trim(),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  status: z.enum(['ACTIVE', 'DISABLED']).default('ACTIVE'),
});
