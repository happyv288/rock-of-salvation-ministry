import api from "../api/axois";

export interface Service {
  _id: string;
  title: string;
  description: string;
  day: string;
  startTime: string;
  endTime: string;
  location: string;
  address: string;
}

export const getNextService = async (): Promise<Service> => {
  const { data } = await api.get("/services");
  return data.data;
};

export const updateNextService = async (
  service: Partial<Service>
): Promise<Service> => {
  const { data } = await api.put("/services", service);
  return data.data;
};