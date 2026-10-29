import mongoose, { Schema, Document, Model } from 'mongoose';
import { IService } from '@digitek/shared';

export interface ServiceDocument extends Omit<IService, '_id' | 'categoryId'>, Document {
  categoryId: mongoose.Types.ObjectId;
}

const ServiceSchema = new Schema<ServiceDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
    shortDescription: {
      type: String,
      required: true,
      maxlength: 250,
      trim: true,
    },
    detailedDescription: {
      type: String,
      required: true,
    },
    coverImage: {
      url: { type: String, required: true },
      fileId: { type: String, required: true },
      altText: { type: String, default: '' },
    },
    galleryImages: [
      {
        url: { type: String, required: true },
        fileId: { type: String, required: true },
        altText: { type: String, default: '' },
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

ServiceSchema.index({ isPublished: 1, isFeatured: 1, displayOrder: 1 });

export const ServiceModel: Model<ServiceDocument> =
  mongoose.models.Service ||
  mongoose.model<ServiceDocument>('Service', ServiceSchema);
