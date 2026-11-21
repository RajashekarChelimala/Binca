import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProductCategory extends Document {
  slug: string;
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  imageUrl?: string;
  imagePublicId?: string;
  imageAlt?: {
    en: string;
    ar: string;
  };
  sortOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductCategorySchema = new Schema<IProductCategory>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    name: {
      en: { type: String, required: true, trim: true },
      ar: { type: String, required: true, trim: true },
    },
    description: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    imageUrl: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    imageAlt: {
      en: { type: String, default: '' },
      ar: { type: String, default: '' },
    },
    sortOrder: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  {
    timestamps: true,
  }
);

export const ProductCategory: Model<IProductCategory> =
  mongoose.models.ProductCategory ||
  mongoose.model<IProductCategory>('ProductCategory', ProductCategorySchema);
