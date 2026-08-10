import mongoose, { Schema, Document } from "mongoose";

export interface ISettings extends Document {
  // ==========================================
  // CHURCH INFORMATION
  // ==========================================
  churchName: string;
  shortName?: string;
  motto?: string;
  about?: string;

  // ==========================================
  // BRANDING
  // ==========================================
  logo?: string;
  favicon?: string;
  heroImage?: string;
  welcomeMessage?: string;
  vision?: string;
  mission?: string;

  // ==========================================
  // CONTACT INFORMATION
  // ==========================================
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  mapLink?: string;

  // ==========================================
  // PASTOR
  // ==========================================
  pastorName?: string;
  pastorTitle?: string;
  pastorBio?: string;

  // ==========================================
  // NEXT SERVICE
  // ==========================================
  nextServiceTitle?: string;
  nextServiceTheme?: string;
  nextServicePreacher?: string;
  nextServiceVenue?: string;
  nextServiceDate?: string;
  nextServiceTime?: string;
  nextServiceCountdown?: string;

  // ==========================================
  // SERVICE SCHEDULE
  // ==========================================
  //
  sundayService?: string;
  mondayService?: string;
  wednesdayService?: string;
  thursdayService?: string;
  fridayService?: string;
  victoryNight?: string;
  midweekService?: string;
  prayerMeeting?: string;
  bibleStudy?: string;

  // ==========================================
  // STATISTICS
  // ==========================================
  yearsOfMinistry?: number;
  weeklyServices?: number;
  totalMinistries?: number;
  livesImpacted?: number;

  // ==========================================
  // SOCIAL MEDIA
  // ==========================================
  facebook?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  twitter?: string;

  // ==========================================
  // GIVING
  // ==========================================
  givingEmail?: string;
  givingPhone?: string;

  // ==========================================
  // LIVESTREAM
  // ==========================================
  livestreamLive?: boolean;
  livestreamTitle?: string;
  livestreamYoutube?: string;
  livestreamYoutubeChannel?: string;
  livestreamFacebook?: string;
  livestreamZoom?: string;
  livestreamServiceTime?: string;
  livestreamDescription?: string;

  // ==========================================
  // SEO
  // ==========================================
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;

  // ==========================================
  // FOOTER
  // ==========================================
  footerText?: string;

  // ==========================================
  // TIMESTAMPS
  // ==========================================
  createdAt: Date;
  updatedAt: Date;
}

const settingsSchema = new Schema<ISettings>(
  {
    // ==========================================
    // CHURCH INFORMATION
    // ==========================================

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

    // ==========================================
    // BRANDING
    // ==========================================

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

    mission: {
      type: String,
      default: "",
    },

    // ==========================================
    // NEXT SERVICE
    // ==========================================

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

    // ==========================================
    // CONTACT INFORMATION
    // ==========================================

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

    // ==========================================
    // PASTOR
    // ==========================================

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

    // ==========================================
    // SERVICE SCHEDULE
    // ==========================================
    // Service Schedule
    sundayService: {
      type: String,
      default: "",
    },

    mondayService: {
      type: String,
      default: "",
    },

    wednesdayService: {
      type: String,
      default: "",
    },

    thursdayService: {
      type: String,
      default: "",
    },

    fridayService: {
      type: String,
      default: "",
    },

    victoryNight: {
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

    // ==========================================
    // STATISTICS
    // ==========================================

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

    // ==========================================
    // SOCIAL MEDIA
    // ==========================================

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

    // ==========================================
    // GIVING
    // ==========================================

    givingEmail: {
      type: String,
      default: "",
    },

    givingPhone: {
      type: String,
      default: "",
    },

    // ==========================================
    // LIVESTREAM
    // ==========================================

    /**
     * Controls whether the church is currently broadcasting.
     *
     * true  = LIVE
     * false = OFFLINE
     */
    livestreamLive: {
      type: Boolean,
      default: false,
    },

    /**
     * Main title displayed on the livestream section.
     */
    livestreamTitle: {
      type: String,
      default: "Join Our Live Broadcast",
    },

    /**
     * YouTube live video URL.
     *
     * Example:
     * https://www.youtube.com/watch?v=XXXXXXXXXXX
     *
     * or:
     * https://www.youtube.com/embed/XXXXXXXXXXX
     */
    livestreamYoutube: {
      type: String,
      default: "",
    },

    /**
     * Church YouTube channel URL.
     */
    livestreamYoutubeChannel: {
      type: String,
      default: "",
    },

    /**
     * Facebook page or Facebook Live URL.
     */
    livestreamFacebook: {
      type: String,
      default: "",
    },

    /**
     * Zoom meeting URL, if applicable.
     */
    livestreamZoom: {
      type: String,
      default: "",
    },

    /**
     * Text displayed as the service time.
     *
     * Example:
     * "Sundays • 8:00 AM"
     */
    livestreamServiceTime: {
      type: String,
      default: "Sundays • 8:00 AM",
    },

    /**
     * Description displayed under the livestream title.
     */
    livestreamDescription: {
      type: String,
      default:
        "Worship with us from anywhere in the world. Experience powerful praise, inspiring messages, and heartfelt prayer live.",
    },

    // ==========================================
    // SEO
    // ==========================================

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

    // ==========================================
    // FOOTER
    // ==========================================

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
