import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IRedirect extends Document {
  sourcePath: string;
  targetPath: string;
  statusCode: number; // 301 or 302
  isActive: boolean;
  createdAt: Date;
}

const RedirectSchema = new Schema<IRedirect>(
  {
    sourcePath: { type: String, required: true, unique: true, index: true },
    targetPath: { type: String, required: true },
    statusCode: { type: Number, default: 301 },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export const Redirect: Model<IRedirect> =
  mongoose.models.Redirect || mongoose.model<IRedirect>('Redirect', RedirectSchema);
