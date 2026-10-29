import mongoose, { Schema, Document, Model } from 'mongoose';
import { ICategory } from '@digitek/shared';

export interface CategoryDocument extends Omit<ICategory, '_id'>, Document {}

const CategorySchema = new Schema<CategoryDocument>(
  {
    name: {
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
    type: {
      type: String,
      enum: ['SERVICE', 'PROJECT', 'PRODUCT'],
      required: true,
      index: true,
    },
    pillar: {
      type: String,
      enum: [
        'SOFTWARE_DIGITAL',
        'IT_INFRASTRUCTURE',
        'COMPUTER_SALES',
        'SECURITY_CCTV',
      ],
      required: true,
      index: true,
    },
    description: {
      type: String,
      maxlength: 300,
    },
    iconName: {
      type: String,
      default: 'Layers',
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

CategorySchema.index({ type: 1, pillar: 1, isPublished: 1 });

export const CategoryModel: Model<CategoryDocument> =
  mongoose.models.Category ||
  mongoose.model<CategoryDocument>('Category', CategorySchema);
