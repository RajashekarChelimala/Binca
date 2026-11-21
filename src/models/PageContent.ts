import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IContentSection {
  sectionKey: string; // e.g. "hero", "about_intro", "cold_chain", "why_choose_us", "buyer_benefits"
  title: {
    en: string;
    ar: string;
  };
  subtitle?: {
    en: string;
    ar: string;
  };
  body?: {
    en: string;
    ar: string;
  };
  primaryCtaLabel?: {
    en: string;
    ar: string;
  };
  primaryCtaUrl?: string;
  secondaryCtaLabel?: {
    en: string;
    ar: string;
  };
  secondaryCtaUrl?: string;
  imageUrl?: string;
  imagePublicId?: string;
  imageAlt?: {
    en: string;
    ar: string;
  };
  badge?: {
    en: string;
    ar: string;
  };
  items?: Array<{
    titleEn: string;
    titleAr: string;
    descriptionEn: string;
    descriptionAr: string;
    icon?: string;
    imageUrl?: string;
  }>;
  isVisible: boolean;
  sortOrder: number;
}

export interface IPageContent extends Document {
  pageKey: string; // "home", "about", "cold-storage", "industries", "contact", "quote", "privacy", "terms"
  seoTitle: {
    en: string;
    ar: string;
  };
  seoDescription: {
    en: string;
    ar: string;
  };
  sections: IContentSection[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ContentSectionSchema = new Schema<IContentSection>(
  {
    sectionKey: { type: String, required: true },
    title: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    subtitle: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    body: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    primaryCtaLabel: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    primaryCtaUrl: { type: String, default: '' },
    secondaryCtaLabel: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    secondaryCtaUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    imageAlt: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    badge: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    items: [
      {
        titleEn: { type: String, default: '' },
        titleAr: { type: String, default: '' },
        descriptionEn: { type: String, default: '' },
        descriptionAr: { type: String, default: '' },
        icon: { type: String, default: '' },
        imageUrl: { type: String, default: '' },
      },
    ],
    isVisible: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { _id: true }
);

const PageContentSchema = new Schema<IPageContent>(
  {
    pageKey: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    seoTitle: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    seoDescription: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    sections: [ContentSectionSchema],
    isPublished: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export const PageContent: Model<IPageContent> =
  mongoose.models.PageContent || mongoose.model<IPageContent>('PageContent', PageContentSchema);
