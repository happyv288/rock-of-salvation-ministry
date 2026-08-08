import mongoose, { Schema, Document } from "mongoose";
export interface IGiving extends Document {
  title: string;
  bankName: string;
  ussdCode?: string;
  accountName: string;
  accountNumber: string;
  paymentLink?: string;
  qrCode?: string;
  description?: string;
  active: boolean;
   createdAt: Date;
  updatedAt: Date;
}

const givingSchema = new Schema<IGiving>(
  {
    title: {
      type: String,
      required: true,
    },

    bankName: {
      type: String,
      required: true,
    },

    ussdCode: {
      type: String,
      default: "",
    },

    accountName: {
      type: String,
      required: true,
    },

    accountNumber: {
      type: String,
      required: true,
    },

    paymentLink: {
      type: String,
      default: "",
    },

    qrCode: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IGiving>("Giving", givingSchema);
