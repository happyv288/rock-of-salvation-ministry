import mongoose, { Schema, Document } from "mongoose";

export interface IGallery extends Document {
  title: string;
  description: string;
  image: string;
  category: string;
  featured: boolean;
   createdAt: Date;
  updatedAt: Date;
}

const gallerySchema = new Schema<IGallery>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IGallery>("Gallery", gallerySchema);
