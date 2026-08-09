import api from "../api/axois";

export interface Settings {
  _id?: string;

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
  email?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
  mapLink?: string;

  // ==========================================
  // PASTOR
  // ==========================================
  pastorName?: string;
  pastorTitle?: string;
  pastorBio?: string;

  // ==========================================
  // SOCIAL MEDIA
  // ==========================================
  facebook?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  twitter?: string;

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
  // GIVING
  // ==========================================
  givingEmail?: string;
  givingPhone?: string;

  // ==========================================
  // LIVESTREAM
  // ==========================================

  // Whether the church is currently broadcasting
  livestreamLive?: boolean;

  // Title displayed on the live section
  livestreamTitle?: string;

  // YouTube live video URL
  livestreamYoutube?: string;

  // YouTube channel URL
  livestreamYoutubeChannel?: string;

  // Facebook live/page URL
  livestreamFacebook?: string;

  // Zoom link if used
  livestreamZoom?: string;

  // Service time displayed on livestream section
  livestreamServiceTime?: string;

  // Optional description for livestream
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
  // OPTIONAL ADMIN / SYSTEM FIELDS
  // ==========================================
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Get the church website settings
 */
export const getSettings = async (): Promise<Settings> => {
  const { data } = await api.get("/settings");

  return data;
};

/**
 * Update the church website settings
 */
export const updateSettings = async (
  settings: Partial<Settings>,
): Promise<Settings> => {
  const { data } = await api.put("/settings", settings);

  return data;
};
