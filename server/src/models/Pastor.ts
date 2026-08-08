import mongoose, { Schema, Document } from "mongoose";

export interface IPastor extends Document {
  name: string;
  title: string;
  image: string;
  introduction: string;
  biography: string;
  

  yearsInMinistry: number;
  churchesPlanted: number;
  countriesReached: number;
  booksWritten: number;

  scripture: string;
  verse: string;
  scriptureMessage: string;

  timeline: {
    year: string;
    title: string;
    description: string;
  }[];
   createdAt: Date;
  updatedAt: Date;
}

const pastorSchema = new Schema<IPastor>(
  {
    name: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    introduction: {
      type: String,
      required: true,
    },

    biography: {
      type: String,
      required: true,
    },

    yearsInMinistry: {
      type: Number,
      default: 0,
    },

    churchesPlanted: {
      type: Number,
      default: 0,
    },

    countriesReached: {
      type: Number,
      default: 0,
    },

    booksWritten: {
      type: Number,
      default: 0,
    },

    scripture: {
      type: String,
      required: true,
    },

    verse: {
      type: String,
      required: true,
    },

    scriptureMessage: {
      type: String,
      required: true,
    },

    timeline: [
      {
        year: String,
        title: String,
        description: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IPastor>("Pastor", pastorSchema);