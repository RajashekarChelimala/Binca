import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISiteSettings extends Document {
  companyName: {
    en: string;
    ar: string;
  };
  tagline: {
    en: string;
    ar: string;
  };
  contact: {
    email: string;
    inquiryNotificationEmail: string;
    phone: string;
    whatsapp: string;
    address: {
      en: string;
      ar: string;
    };
    city: {
      en: string;
      ar: string;
    };
    country: {
      en: string;
      ar: string;
    };
    coordinates?: {
      lat: number;
      lng: number;
    };
    googleMapsEmbedUrl?: string;
  };
  businessHours: {
    en: string;
    ar: string;
  };
  branding: {
    logoUrl?: string;
    logoPublicId?: string;
    faviconUrl?: string;
    primaryColor?: string;
  };
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
  seoDefaults: {
    metaTitle: {
      en: string;
      ar: string;
    };
    metaDescription: {
      en: string;
      ar: string;
    };
    ogImageUrl?: string;
  };
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    companyName: {
      en: { type: String, default: 'Binca International' },
      ar: { type: String, default: 'بينكا إنترناشيونال' },
    },
    tagline: {
      en: { type: String, default: 'Premium International Food Import & Cold Chain Supply in Oman' },
      ar: { type: String, default: 'استيراد الأغذية الدولية الفاخرة وسلسلة التبريد المعتمدة في سلطنة عمان' },
    },
    contact: {
      email: { type: String, default: 'info@bincainternational.com' },
      inquiryNotificationEmail: { type: String, default: 'inquiries@bincainternational.com' },
      phone: { type: String, default: '+968 9202 3673' },
      whatsapp: { type: String, default: '+968 9202 3673' },
      address: {
        en: { type: String, default: 'Way No. 6527, Block 165, Al Wadi Al Kabir, Mutrah' },
        ar: { type: String, default: 'سكة رقم 6527، مجمع 165، الوادي الكبير، مطرح' },
      },
      city: {
        en: { type: String, default: 'Muscat' },
        ar: { type: String, default: 'مسقط' },
      },
      country: {
        en: { type: String, default: 'Sultanate of Oman' },
        ar: { type: String, default: 'سلطنة عمان' },
      },
      coordinates: {
        lat: { type: Number, default: 23.5786 },
        lng: { type: Number, default: 58.5529 },
      },
      googleMapsEmbedUrl: { type: String, default: '' },
    },
    businessHours: {
      en: { type: String, default: 'Sunday – Thursday: 8:00 AM – 5:00 PM' },
      ar: { type: String, default: 'الأحد – الخميس: 8:00 صباحاً – 5:00 مساءً' },
    },
    branding: {
      logoUrl: { type: String, default: '' },
      logoPublicId: { type: String, default: '' },
      faviconUrl: { type: String, default: '' },
      primaryColor: { type: String, default: '#0d3826' },
    },
    socialLinks: {
      linkedin: { type: String, default: '' },
      instagram: { type: String, default: '' },
      facebook: { type: String, default: '' },
      twitter: { type: String, default: '' },
    },
    seoDefaults: {
      metaTitle: {
        en: { type: String, default: 'Binca International | Raw Meat & Food Import Supply in Oman' },
        ar: { type: String, default: 'بينكا إنترناشيونال | توريد واستيراد اللحوم والأغذية في عمان' },
      },
      metaDescription: {
        en: {
          type: String,
          default:
            'Binca International imports premium raw meat and food products, utilizing certified leased commercial cold storage to supply restaurants and commercial buyers across Oman.',
        },
        ar: {
          type: String,
          default:
            'تستورد بينكا إنترناشيونال أجود أنواع اللحوم النيئة والمنتجات الغذائية مع توفير حجرات تجميد مبردة معتمدة ومخصصة لتوريد المطاعم والشركات في سلطنة عمان.',
        },
      },
      ogImageUrl: { type: String, default: '' },
    },
  },
  {
    timestamps: true,
  }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings || mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
