import api from "../api/axois";

export interface Ministry {
  _id?: string;

  name: string;
  slug?: string;

  // Card
  description: string;
   shortDescription: string;

  // Details Page
  fullDescription: string;
  leader: string;

  meetingDay: string;
  meetingTime: string;

  image: string;
  location: string;

  mission: string;
  vision: string;
  bibleVerse: string;

  createdAt?: string;
  updatedAt?: string;
}

// ==============================
// Get all ministries
// ==============================
export const getMinistries = async (): Promise<Ministry[]> => {
  const { data } = await api.get("/ministries");

  return data.data ?? data;
};

// ==============================
// Get ministry by ID
// ==============================
export const getMinistry = async (id: string): Promise<Ministry> => {
  const { data } = await api.get(`/ministries/${id}`);

  return data.data ?? data;
};

// ==============================
// Get ministry by slug
// ==============================
export const getMinistryBySlug = async (slug: string): Promise<Ministry> => {
  const { data } = await api.get(`/ministries/slug/${slug}`);

  return data.data ?? data;
};

// ==============================
// Create ministry
// ==============================
export const createMinistry = async (
  ministry: Omit<Ministry, "_id" | "createdAt" | "updatedAt">,
): Promise<Ministry> => {
  const { data } = await api.post("/ministries", ministry);

  return data.data ?? data;
};

// ==============================
// Update ministry
// ==============================
export const updateMinistry = async (
  id: string,
  ministry: Partial<Ministry>,
): Promise<Ministry> => {
  const { data } = await api.put(`/ministries/${id}`, ministry);

  return data.data ?? data;
};

// ==============================
// Delete ministry
// ==============================
export const deleteMinistry = async (id: string) => {
  const { data } = await api.delete(`/ministries/${id}`);

  return data;
};
