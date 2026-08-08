import mongoose, { Schema, Document } from "mongoose";

export interface ISettings extends Document {
  // Church Information
  churchName: string;
  shortName?: string;
  motto?: string;
  about?: string;
  logo?: string;
  favicon?: string;
  heroImage?: string;
  welcomeMessage?: string;
  vision?: string;
  mission?: string;
   createdAt: Date;
  updatedAt: Date;

  // Contact
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  mapLink?: string;

  // Pastor
  pastorName?: string;
  pastorTitle?: string;
  pastorBio?: string;

  // Service Schedule
  sundayService?: string;
  midweekService?: string;
  prayerMeeting?: string;
  bibleStudy?: string;

  yearsOfMinistry?: number;
  weeklyServices?: number;
  totalMinistries?: number;
  livesImpacted?: number;

  // Social Media
  facebook?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  twitter?: string;

  nextServiceTitle?: string;
  nextServiceTheme?: string;
  nextServicePreacher?: string;
  nextServiceVenue?: string;
  nextServiceDate?: string;
  nextServiceTime?: string;
  nextServiceCountdown?: string;

  // Giving
  givingEmail?: string;
  givingPhone?: string;

  // Livestream
  livestreamYoutube?: string;
  livestreamFacebook?: string;
  livestreamZoom?: string;

  // SEO
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;

  // Footer
  footerText?: string;
}

const settingsSchema = new Schema<ISettings>(
  {
    // Church Information
    churchName: {
      type: String,
      default: "",
    },
    shortName: {
      type: String,
      default: "",
    },
    motto: {
      type: String,
      default: "",
    },
    about: {
      type: String,
      default: "",
    },
    logo: {
      type: String,
      default: "",
    },
    favicon: {
      type: String,
      default: "",
    },
    heroImage: {
      type: String,
      default: "",
    },
    welcomeMessage: {
      type: String,
      default: "",
    },
    vision: {
      type: String,
      default: "",
    },

    // Next Service
    nextServiceTitle: {
      type: String,
      default: "",
    },

    nextServiceTheme: {
      type: String,
      default: "",
    },

    nextServicePreacher: {
      type: String,
      default: "",
    },

    nextServiceVenue: {
      type: String,
      default: "",
    },

    nextServiceDate: {
      type: String,
      default: "",
    },

    nextServiceTime: {
      type: String,
      default: "",
    },

    nextServiceCountdown: {
      type: String,
      default: "",
    },
    mission: {
      type: String,
      default: "",
    },

    // Contact
    phone: {
      type: String,
      default: "",
    },
    whatsapp: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      default: "",
    },
    mapLink: {
      type: String,
      default: "",
    },

    // Pastor
    pastorName: {
      type: String,
      default: "",
    },
    pastorTitle: {
      type: String,
      default: "",
    },
    pastorBio: {
      type: String,
      default: "",
    },

    // Service Schedule
    sundayService: {
      type: String,
      default: "",
    },
    midweekService: {
      type: String,
      default: "",
    },
    prayerMeeting: {
      type: String,
      default: "",
    },
    bibleStudy: {
      type: String,
      default: "",
    },

    // Statistics
    yearsOfMinistry: {
      type: Number,
      default: 0,
    },

    weeklyServices: {
      type: Number,
      default: 0,
    },

    totalMinistries: {
      type: Number,
      default: 0,
    },

    livesImpacted: {
      type: Number,
      default: 0,
    },

    // Social Media
    facebook: {
      type: String,
      default: "",
    },
    instagram: {
      type: String,
      default: "",
    },
    youtube: {
      type: String,
      default: "",
    },
    tiktok: {
      type: String,
      default: "",
    },
    twitter: {
      type: String,
      default: "",
    },

    // Giving
    givingEmail: {
      type: String,
      default: "",
    },
    givingPhone: {
      type: String,
      default: "",
    },

    // Livestream
    livestreamYoutube: {
      type: String,
      default: "",
    },
    livestreamFacebook: {
      type: String,
      default: "",
    },
    livestreamZoom: {
      type: String,
      default: "",
    },

    // SEO
    seoTitle: {
      type: String,
      default: "",
    },
    seoDescription: {
      type: String,
      default: "",
    },
    seoKeywords: {
      type: String,
      default: "",
    },

    // Footer
    footerText: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<ISettings>("Settings", settingsSchema);
