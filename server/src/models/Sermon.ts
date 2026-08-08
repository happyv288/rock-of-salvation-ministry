import mongoose, { Schema, Document } from "mongoose";

export interface ISermon extends Document {
  title: string;
  speaker: string;
  description: string;
  scripture: string;
  category: string;

  youtubeUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
  thumbnail?: string;

  featured: boolean;
  sermonDate: Date;

  createdAt: Date;
  updatedAt: Date;
}

const sermonSchema = new Schema<ISermon>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    speaker: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    scripture: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    // YouTube video
    youtubeUrl: {
      type: String,
    },

    // Direct uploaded video
    videoUrl: {
      type: String,
    },

    // Optional audio
    audioUrl: {
      type: String,
    },

    // Optional thumbnail
    thumbnail: {
      type: String,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    sermonDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<ISermon>("Sermon", sermonSchema);