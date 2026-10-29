import mongoose, { Schema, Document, Model } from 'mongoose';
import { IProject } from '@digitek/shared';

export interface ProjectDocument extends Omit<IProject, '_id' | 'categoryId'>, Document {
  categoryId: mongoose.Types.ObjectId;
}

const ProjectSchema = new Schema<ProjectDocument>(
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
    featuredImage: {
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
    technologiesUsed: [{ type: String, trim: true }],
    projectUrl: {
      type: String,
      trim: true,
    },
    completionDate: {
      type: Date,
    },
    clientLocation: {
      type: String,
      default: 'Viramgam, Gujarat',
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

ProjectSchema.index({ isPublished: 1, isFeatured: 1, createdAt: -1 });

export const ProjectModel: Model<ProjectDocument> =
  mongoose.models.Project ||
  mongoose.model<ProjectDocument>('Project', ProjectSchema);
