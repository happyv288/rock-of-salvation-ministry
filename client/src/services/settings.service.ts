import api from "../api/axois";
export interface Settings {
  _id?: string;

  // Church
  churchName: string;
  shortName?: string;
  motto?: string;
  about?: string;
  logo?: string;
  favicon?: string;

  // Contact
  email?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
  mapLink?: string;

  // Pastor
  pastorName?: string;
  pastorTitle?: string;
  pastorBio?: string;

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

  // Service Schedule
  sundayService?: string;
  midweekService?: string;
  prayerMeeting?: string;
  bibleStudy?: string;

  // Statistics
  yearsOfMinistry?: number;
  weeklyServices?: number;
  totalMinistries?: number;
  livesImpacted?: number;

  

  heroImage?: string;
  welcomeMessage?: string;
  vision?: string;
  mission?: string;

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

export const getSettings = async (): Promise<Settings> => {
  const { data } = await api.get("/settings");
  return data;
};

export const updateSettings = async (
  settings: Partial<Settings>,
): Promise<Settings> => {
  const { data } = await api.put("/settings", settings);
  return data;
};
