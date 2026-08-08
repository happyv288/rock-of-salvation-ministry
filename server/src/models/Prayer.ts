import mongoose, { Schema, Document } from "mongoose";

export interface IPrayerRequest extends Document {
  name: string;
  email: string;
  phone?: string;
  request: string;
  anonymous: boolean;
  status: "Pending" | "Praying" | "Answered";
   createdAt: Date;
  updatedAt: Date;
}

const prayerRequestSchema = new Schema<IPrayerRequest>(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      default: "",
    },

    request: {
      type: String,
      required: true,
    },

    anonymous: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["Pending", "Praying", "Answered"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IPrayerRequest>(
  "PrayerRequest",
  prayerRequestSchema,
);
