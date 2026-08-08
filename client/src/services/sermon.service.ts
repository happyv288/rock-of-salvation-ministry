import api from "../api/axois";

export type Sermon = {
  _id?: string;
  title: string;
  speaker: string;
  description: string;
  scripture: string;
  category: string;

  sermonDate: string;

  youtubeUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
  image?: string;

  featured: boolean;

  createdAt?: string;
  updatedAt?: string;
};
/* =========================
   GET ALL SERMONS
========================= */

export const getSermons = async (): Promise<Sermon[]> => {
  const response = await api.get("/sermons");

  return response.data;
};

/* =========================
   GET SINGLE SERMON
========================= */

export const getSermon = async (id: string): Promise<Sermon> => {
  const response = await api.get(`/sermons/${id}`);

  return response.data;
};

/* =========================
   CREATE SERMON
========================= */

export const createSermon = async (
  sermon: Partial<Sermon>,
): Promise<Sermon> => {
  const response = await api.post("/sermons", sermon);

  return response.data;
};

/* =========================
   UPDATE SERMON
========================= */

export const updateSermon = async (
  id: string,
  sermon: Partial<Sermon>,
): Promise<Sermon> => {
  const response = await api.put(`/sermons/${id}`, sermon);

  return response.data;
};

/* =========================
   DELETE SERMON
========================= */

export const deleteSermon = async (id: string): Promise<void> => {
  await api.delete(`/sermons/${id}`);
};
