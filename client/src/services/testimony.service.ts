import api from "../api/axois";

export interface Testimony {
  _id?: string;
  fullName: string;
  email?: string;
  phone?: string;

  title: string;
  category: string;
  testimony: string;

  image?: string;

  status: "pending" | "approved" | "declined";

  featured: boolean;

  createdAt?: string;
  updatedAt?: string;
}

/* ==========================
   PUBLIC
========================== */

export const submitTestimony = async (
  testimony: Partial<Testimony>,
): Promise<Testimony> => {
  const { data } = await api.post("/testimonies", testimony);

  return data.data;
};

export const getTestimonies = async (): Promise<Testimony[]> => {
  const { data } = await api.get("/testimonies");

  return data.data;
};

export const getTestimony = async (id: string): Promise<Testimony> => {
  const { data } = await api.get(`/testimonies/${id}`);

  return data.data;
};

/* ==========================
   ADMIN
========================== */

export const getAdminTestimonies = async (): Promise<Testimony[]> => {
  const { data } = await api.get("/testimonies/admin/all");

  return data.data;
};

/* ==========================
   UPDATE TESTIMONY
========================== */

export const updateTestimony = async (
  id: string,
  testimony: Partial<Testimony>,
): Promise<Testimony> => {
  const { data } = await api.put(`/testimonies/${id}`, testimony);

  return data.data;
};

/* ==========================
   APPROVE
========================== */

export const approveTestimony = async (id: string): Promise<Testimony> => {
  const { data } = await api.patch(`/testimonies/${id}/approve`);

  return data.data;
};

/* ==========================
   DECLINE
========================== */

export const declineTestimony = async (id: string): Promise<Testimony> => {
  const { data } = await api.patch(`/testimonies/${id}/decline`);

  return data.data;
};

/* ==========================
   FEATURE / UNFEATURE
========================== */

export const featureTestimony = async (id: string): Promise<Testimony> => {
  const { data } = await api.patch(`/testimonies/${id}/feature`);

  return data.data;
};

/* ==========================
   DELETE
========================== */

export const deleteTestimony = async (id: string): Promise<void> => {
  await api.delete(`/testimonies/${id}`);
};
