import mongoose, { Schema, Document, Model } from 'mongoose';
import { IBusinessSettings } from '@digitek/shared';

export interface BusinessSettingsDocument
  extends Omit<IBusinessSettings, '_id'>,
    Document {}

const BusinessSettingsSchema = new Schema<BusinessSettingsDocument>(
  {
    businessName: {
      type: String,
      default: 'Digitek Solutions',
      trim: true,
    },
    tagline: {
      type: String,
      trim: true,
    },
    aboutUsContent: {
      type: String,
    },
    missionStatement: {
      type: String,
    },
    phonePrimary: {
      type: String,
      required: true,
      trim: true,
    },
    whatsappNumber: {
      type: String,
      required: true,
      trim: true,
    },
    emailPrimary: {
      type: String,
      lowercase: true,
      trim: true,
    },
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: 'Viramgam' },
      state: { type: String, default: 'Gujarat' },
      postalCode: { type: String, default: '382150' },
      googleMapsEmbedUrl: { type: String, default: '' },
      googleMapsLink: { type: String, default: '' },
    },
    businessHours: {
      type: String,
      default: 'Monday – Saturday: 9:30 AM – 8:30 PM (Sunday Closed)',
    },
    socialLinks: {
      facebook: { type: String, default: '' },
      instagram: { type: String, default: '' },
      linkedin: { type: String, default: '' },
    },
  },
  {
    timestamps: true,
  }
);

export const BusinessSettingsModel: Model<BusinessSettingsDocument> =
  mongoose.models.BusinessSettings ||
  mongoose.model<BusinessSettingsDocument>(
    'BusinessSettings',
    BusinessSettingsSchema
  );
