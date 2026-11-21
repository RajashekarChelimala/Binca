import mongoose, { Schema, Document, Model } from 'mongoose';

export type InquiryStatus = 'new' | 'contacted' | 'quotation_sent' | 'converted' | 'closed';

export interface IInquiryHistory {
  status: InquiryStatus;
  changedBy: string;
  note?: string;
  timestamp: Date;
}

export interface IInquiry extends Document {
  status: InquiryStatus;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  countryOrArea: string;
  productOrCategoryInterest?: string;
  productId?: mongoose.Types.ObjectId;
  estimatedQuantity?: string;
  preferredPackaging?: string;
  message: string;
  internalNotes?: string;
  assignedTo?: string;
  statusHistory: IInquiryHistory[];
  emailNotificationSent: boolean;
  emailError?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    status: {
      type: String,
      enum: ['new', 'contacted', 'quotation_sent', 'converted', 'closed'],
      default: 'new',
      index: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    countryOrArea: {
      type: String,
      default: 'Oman',
    },
    productOrCategoryInterest: {
      type: String,
      default: '',
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
    },
    estimatedQuantity: {
      type: String,
      default: '',
    },
    preferredPackaging: {
      type: String,
      default: '',
    },
    message: {
      type: String,
      required: true,
    },
    internalNotes: {
      type: String,
      default: '',
    },
    assignedTo: {
      type: String,
      default: '',
    },
    statusHistory: [
      {
        status: { type: String, required: true },
        changedBy: { type: String, required: true },
        note: { type: String, default: '' },
        timestamp: { type: Date, default: Date.now },
      },
    ],
    emailNotificationSent: {
      type: Boolean,
      default: false,
    },
    emailError: {
      type: String,
    },
    ipAddress: {
      type: String,
    },
    userAgent: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

InquirySchema.index({ createdAt: -1 });

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>('Inquiry', InquirySchema);
