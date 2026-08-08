import mongoose, { Schema, Document } from "mongoose";

export interface IProgram extends Document {
  title: string;
  description: string;
  day: string;
  time: string;
  location: string;
  image: string;
  featured: boolean;
   createdAt: Date;
  updatedAt: Date;
}

const programSchema = new Schema<IProgram>(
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

    day: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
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

export default mongoose.model<IProgram>("Program", programSchema);
