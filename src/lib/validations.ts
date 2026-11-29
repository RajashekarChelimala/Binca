import { z } from 'zod';

// Inquiry validation schema
export const InquiryFormSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  companyName: z.string().min(2, 'Company name must be at least 2 characters').max(120),
  email: z.string().email('Please enter a valid business email address'),
  phone: z.string().min(7, 'Please enter a valid telephone or WhatsApp number').max(30),
  countryOrArea: z.string().default('Oman'),
  productOrCategoryInterest: z.string().optional().default(''),
  productId: z.string().optional(),
  estimatedQuantity: z.string().optional().default(''),
  preferredPackaging: z.string().optional().default(''),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000),
  consentPrivacy: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the privacy notice to submit an inquiry',
  }),
});

// Admin login schema
export const AdminLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

// Admin change password schema
export const AdminChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

// Product Category schema
export const ProductCategorySchema = z.object({
  slug: z.string().min(2).max(100),
  name: z.object({
    en: z.string().min(2),
    ar: z.string().min(2),
  }),
  description: z.object({
    en: z.string().default(''),
    ar: z.string().default(''),
  }),
  imageUrl: z.string().optional().default(''),
  imagePublicId: z.string().optional().default(''),
  imageAlt: z
    .object({
      en: z.string().default(''),
      ar: z.string().default(''),
    })
    .optional(),
  sortOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

const imageUrlSchema = z
  .string()
  .min(1, 'Image URL is required')
  .refine((val) => val.startsWith('/') || /^https?:\/\/.+/i.test(val), {
    message: 'Invalid URL (must be an http/https URL or local path starting with /)',
  });

// Product Schema
export const ProductSchemaValidation = z.object({
  slug: z.object({
    en: z.string().min(2),
    ar: z.string().min(2),
  }),
  name: z.object({
    en: z.string().min(2),
    ar: z.string().min(2),
  }),
  categoryId: z.preprocess(
    (val) =>
      typeof val === 'object' && val !== null && '_id' in val
        ? String((val as { _id: unknown })._id)
        : val,
    z.string().min(1, 'Category is required')
  ),
  description: z.object({
    en: z.string().default(''),
    ar: z.string().default(''),
  }),
  images: z
    .array(
      z.object({
        url: imageUrlSchema,
        publicId: z.string().optional().default(''),
        altEn: z.string().optional().default(''),
        altAr: z.string().optional().default(''),
        isPrimary: z.boolean().optional().default(false),
      })
    )
    .min(1, 'At least one product image is required'),
  originCountry: z.object({
    en: z.string().default(''),
    ar: z.string().default(''),
  }),
  cutForm: z.object({
    en: z.string().default(''),
    ar: z.string().default(''),
  }),
  packagingStorage: z.object({
    en: z.string().default(''),
    ar: z.string().default(''),
  }),
  specifications: z
    .array(
      z.object({
        labelEn: z.string(),
        labelAr: z.string(),
        valueEn: z.string(),
        valueAr: z.string(),
      })
    )
    .default([]),
  availabilityStatus: z.enum(['in_stock', 'upon_request', 'seasonal', 'out_of_stock']),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().default(0),
  seoTitle: z
    .object({
      en: z.string().default(''),
      ar: z.string().default(''),
    })
    .optional(),
  seoDescription: z
    .object({
      en: z.string().default(''),
      ar: z.string().default(''),
    })
    .optional(),
});

// Site Settings Schema
export const SiteSettingsSchemaValidation = z.object({
  companyName: z.object({
    en: z.string().min(1),
    ar: z.string().min(1),
  }),
  tagline: z.object({
    en: z.string().default(''),
    ar: z.string().default(''),
  }),
  contact: z.object({
    email: z.string().email(),
    inquiryNotificationEmail: z.string().email(),
    phone: z.string().min(5),
    whatsapp: z.string().default(''),
    address: z.object({
      en: z.string().default(''),
      ar: z.string().default(''),
    }),
    city: z.object({
      en: z.string().default(''),
      ar: z.string().default(''),
    }),
    country: z.object({
      en: z.string().default(''),
      ar: z.string().default(''),
    }),
    coordinates: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .optional(),
    googleMapsEmbedUrl: z.string().optional().default(''),
  }),
  businessHours: z.object({
    en: z.string().default(''),
    ar: z.string().default(''),
  }),
  branding: z.object({
    logoUrl: z.string().optional().default(''),
    logoPublicId: z.string().optional().default(''),
    faviconUrl: z.string().optional().default(''),
    primaryColor: z.string().optional().default('#0d3826'),
  }),
  socialLinks: z
    .object({
      linkedin: z.string().optional().default(''),
      instagram: z.string().optional().default(''),
      facebook: z.string().optional().default(''),
      twitter: z.string().optional().default(''),
    })
    .optional(),
  seoDefaults: z.object({
    metaTitle: z.object({
      en: z.string().default(''),
      ar: z.string().default(''),
    }),
    metaDescription: z.object({
      en: z.string().default(''),
      ar: z.string().default(''),
    }),
    ogImageUrl: z.string().optional().default(''),
  }),
});
