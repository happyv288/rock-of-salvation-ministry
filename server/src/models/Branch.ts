import mongoose, { Document, Schema } from "mongoose";

export interface IBranch extends Document {
  name: string;
  address: string;
  serviceTime: string;
  pastorName?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  mapLink?: string;
  image?: string;
  description?: string;
  isMainBranch: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const branchSchema = new Schema<IBranch>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    serviceTime: {
      type: String,
      required: true,
      trim: true,
    },

    pastorName: {
      type: String,
      default: "",
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    whatsapp: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      default: "",
      trim: true,
    },

    mapLink: {
      type: String,
      default: "",
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    isMainBranch: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IBranch>("Branch", branchSchema);
