import api from "../api/axois";

export interface Activity {
  id: string;
  type: string;
  title: string;
  description: string;
  createdAt: string;
}

export const getRecentActivities = async (): Promise<Activity[]> => {
  const { data } = await api.get("/dashboard/activities");
  return data.data;
};