import mongoose, { Schema, Document, Model } from 'mongoose';
import { IEnquiry } from '@digitek/shared';

export interface EnquiryDocument extends Omit<IEnquiry, '_id'>, Document {}

const EnquirySchema = new Schema<EnquiryDocument>(
  {
    customerName: {
      type: String,
      required: true,
      maxlength: 100,
      trim: true,
    },
    contactPhone: {
      type: String,
      required: true,
      maxlength: 20,
      trim: true,
    },
    contactEmail: {
      type: String,
      maxlength: 100,
      lowercase: true,
      trim: true,
    },
    subjectCategory: {
      type: String,
      enum: [
        'SERVICE_ENQUIRY',
        'PRODUCT_ENQUIRY',
        'PROJECT_SIMILAR',
        'CCTV_SURVEILLANCE',
        'GENERAL',
      ],
      required: true,
    },
    referenceItem: {
      itemType: {
        type: String,
        enum: ['SERVICE', 'PRODUCT', 'PROJECT', null],
        default: null,
      },
      itemName: { type: String, default: '' },
      itemSkuOrSlug: { type: String, default: '' },
    },
    message: {
      type: String,
      required: true,
      maxlength: 1500,
      trim: true,
    },
    status: {
      type: String,
      enum: ['NEW', 'CONTACTED', 'CLOSED', 'SPAM'],
      default: 'NEW',
      index: true,
    },
    ipHash: {
      type: String,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

EnquirySchema.index({ status: 1, createdAt: -1 });

export const EnquiryModel: Model<EnquiryDocument> =
  mongoose.models.Enquiry ||
  mongoose.model<EnquiryDocument>('Enquiry', EnquirySchema);
