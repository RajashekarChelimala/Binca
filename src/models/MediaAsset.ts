import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMediaAsset extends Document {
  publicId: string;
  secureUrl: string;
  format: string;
  bytes: number;
  width: number;
  height: number;
  altEn: string;
  altAr: string;
  folder: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const MediaAssetSchema = new Schema<IMediaAsset>(
  {
    publicId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    secureUrl: {
      type: String,
      required: true,
    },
    format: {
      type: String,
      default: '',
    },
    bytes: {
      type: Number,
      default: 0,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    altEn: {
      type: String,
      default: '',
    },
    altAr: {
      type: String,
      default: '',
    },
    folder: {
      type: String,
      default: 'binca',
      index: true,
    },
    tags: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const MediaAsset: Model<IMediaAsset> =
  mongoose.models.MediaAsset || mongoose.model<IMediaAsset>('MediaAsset', MediaAssetSchema);
