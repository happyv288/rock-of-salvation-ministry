import mongoose, { Document, Schema } from "mongoose";
export interface ITestimony extends Document {
  fullName: string;
  email?: string;
  phone?: string;
  title: string;
  category: string;
  testimony: string;
  image?: string;

  status: "pending" | "approved" | "declined";

  featured: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const testimonySchema = new Schema<ITestimony>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    testimony: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "declined"],
      default: "pending",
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

export default mongoose.model<ITestimony>("Testimony", testimonySchema);
