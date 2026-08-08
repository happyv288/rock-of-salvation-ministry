import mongoose, { Schema, Document } from "mongoose";

export interface IDonation extends Document {
  donor: string;
  email: string;
  phone?: string;
  category: string;
  amount: number;
  method:
    | "Paystack"
    | "Flutterwave"
    | "Bank Transfer"
    | "USSD"
    | "Cash"
    | "POS";
  status: "Pending" | "Completed" | "Failed";
  transactionId?: string;
  reference: string;
  anonymous: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const donationSchema = new Schema<IDonation>(
  {
    donor: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Tithes",
        "Offerings",
        "Building Project",
        "Missions",
        "Thanksgiving",
        "First Fruits",
        "Kingdom Partnership",
      ],
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
    },

    method: {
      type: String,
      required: true,
      enum: ["Paystack", "Flutterwave", "Bank Transfer", "USSD", "Cash", "POS"],
      default: "Paystack",
    },
    status: {
      type: String,
      enum: ["Pending", "Completed", "Failed"],
      default: "Pending",
    },

    transactionId: {
      type: String,
      default: "",
    },

    reference: {
      type: String,
      required: true,
      unique: true,
    },

    anonymous: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IDonation>("Donation", donationSchema);
