import api from "../api/axois";

export interface Prayer {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  request: string;
  anonymous: boolean;
  status: "Pending" | "Praying" | "Answered";
  createdAt?: string;
  updatedAt?: string;
}

// Visitor submits prayer request
export const createPrayer = async (
  prayer: Omit<
    Prayer,
    "_id" | "status" | "createdAt" | "updatedAt"
  >
): Promise<Prayer> => {
  const { data } = await api.post("/prayers", prayer);
  return data;
};

// Dashboard recent prayers
export const getRecentPrayers = async (): Promise<Prayer[]> => {
  const { data } = await api.get("/prayers");
  return data.slice(0, 4);
};

// Admin gets all prayer requests
export const getPrayers = async (): Promise<Prayer[]> => {
  const { data } = await api.get("/prayers");
  return data;
};

// Admin gets one prayer request
export const getPrayer = async (
  id: string
): Promise<Prayer> => {
  const { data } = await api.get(`/prayers/${id}`);
  return data;
};

// Admin updates prayer status
export const updatePrayer = async (
  id: string,
  status: "Pending" | "Praying" | "Answered"
): Promise<Prayer> => {
  const { data } = await api.put(`/prayers/${id}`, {
    status,
  });

  return data;
};

// Admin deletes prayer request
export const deletePrayer = async (
  id: string
): Promise<void> => {
  await api.delete(`/prayers/${id}`);
};