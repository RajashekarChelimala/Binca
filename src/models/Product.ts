import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProductImage {
  url: string;
  publicId?: string;
  altEn?: string;
  altAr?: string;
  isPrimary?: boolean;
}

export interface IProduct extends Document {
  slug: {
    en: string;
    ar: string;
  };
  name: {
    en: string;
    ar: string;
  };
  categoryId: mongoose.Types.ObjectId;
  description: {
    en: string;
    ar: string;
  };
  images: IProductImage[];
  originCountry: {
    en: string;
    ar: string;
  };
  cutForm: {
    en: string;
    ar: string;
  };
  packagingStorage: {
    en: string;
    ar: string;
  };
  specifications: Array<{
    labelEn: string;
    labelAr: string;
    valueEn: string;
    valueAr: string;
  }>;
  availabilityStatus: 'in_stock' | 'upon_request' | 'seasonal' | 'out_of_stock';
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  seoTitle?: {
    en: string;
    ar: string;
  };
  seoDescription?: {
    en: string;
    ar: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    slug: {
      en: { type: String, required: true, trim: true, lowercase: true, index: true },
      ar: { type: String, required: true, trim: true, lowercase: true, index: true },
    },
    name: {
      en: { type: String, required: true, trim: true },
      ar: { type: String, required: true, trim: true },
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'ProductCategory',
      required: true,
      index: true,
    },
    description: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, default: '' },
        altEn: { type: String, default: '' },
        altAr: { type: String, default: '' },
        isPrimary: { type: Boolean, default: false },
      },
    ],
    originCountry: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    cutForm: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    packagingStorage: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    specifications: [
      {
        labelEn: { type: String, default: '' },
        labelAr: { type: String, default: '' },
        valueEn: { type: String, default: '' },
        valueAr: { type: String, default: '' },
      },
    ],
    availabilityStatus: {
      type: String,
      enum: ['in_stock', 'upon_request', 'seasonal', 'out_of_stock'],
      default: 'upon_request',
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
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
  },
  {
    timestamps: true,
  }
);

// Compound index for quick catalog queries
ProductSchema.index({ isPublished: 1, categoryId: 1, sortOrder: 1 });

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
