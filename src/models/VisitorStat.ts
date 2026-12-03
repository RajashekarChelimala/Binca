import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IVisitorStat extends Document {
  dateKey: string; // YYYY-MM-DD
  monthKey: string; // YYYY-MM
  pageViews: number;
  uniqueVisitors: number;
  createdAt: Date;
  updatedAt: Date;
}

const VisitorStatSchema = new Schema<IVisitorStat>(
  {
    dateKey: { type: String, required: true, unique: true, index: true },
    monthKey: { type: String, required: true, index: true },
    pageViews: { type: Number, default: 0 },
    uniqueVisitors: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const VisitorStat: Model<IVisitorStat> =
  mongoose.models.VisitorStat || mongoose.model<IVisitorStat>('VisitorStat', VisitorStatSchema);
