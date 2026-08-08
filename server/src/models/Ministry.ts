import mongoose, { Schema, Document } from "mongoose";

export interface IMinistry extends Document {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  fullDescription: string;
  leader: string;
  meetingDay: string;
  meetingTime: string;
  bibleVerse: string;
  location: string;
  vision: string;
  mission: string;
  responsibilities: string[];
  joinInformation: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}
const ministrySchema = new Schema<IMinistry>(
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
    },

    shortDescription: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      required: true,
    },

    fullDescription: {
      type: String,
      default: "",
    },

    leader: {
      type: String,
      required: true,
    },

    meetingDay: {
      type: String,
      required: true,
    },

    meetingTime: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    mission: {
      type: String,
      default: "",
    },

    vision: {
      type: String,
      default: "",
    },

    bibleVerse: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);
export default mongoose.model<IMinistry>("Ministry", ministrySchema);
