import mongoose, { Schema, Document, Model } from 'mongoose';
import { IProduct } from '@digitek/shared';

export interface ProductDocument extends Omit<IProduct, '_id' | 'categoryId'>, Document {
  categoryId: mongoose.Types.ObjectId;
}

const ProductSchema = new Schema<ProductDocument>(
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
    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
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
    },
    specifications: [
      {
        key: { type: String, required: true, trim: true },
        value: { type: String, required: true, trim: true },
      },
    ],
    images: [
      {
        url: { type: String, required: true },
        fileId: { type: String, required: true },
        altText: { type: String, default: '' },
      },
    ],
    sellingPrice: {
      type: Number,
      default: null,
    },
    originalPrice: {
      type: Number,
      default: null,
    },
    discountPercentage: {
      type: Number,
      default: null,
    },
    showPricePublicly: {
      type: Boolean,
      default: true,
    },
    availabilityStatus: {
      type: String,
      enum: ['IN_STOCK', 'AVAILABLE_ON_REQUEST', 'OUT_OF_STOCK', 'DISCONTINUED'],
      default: 'IN_STOCK',
      index: true,
    },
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
  },
  {
    timestamps: true,
  }
);

ProductSchema.index({
  name: 'text',
  shortDescription: 'text',
  sku: 'text',
});

ProductSchema.index({ isPublished: 1, categoryId: 1, availabilityStatus: 1 });

export const ProductModel: Model<ProductDocument> =
  mongoose.models.Product ||
  mongoose.model<ProductDocument>('Product', ProductSchema);
