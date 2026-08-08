import api from "../api/axois";

/* ============================
   Dashboard Statistics
============================ */

export interface DashboardStats {
  users: number;
  sermons: number;
  events: number;
  gallery: number;
  ministries: number;
  programs: number;
  prayers: number;
  contacts: number;
  donations: number;
  totalDonationAmount: number;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await api.get("/dashboard");
  return data.data;
};

/* ============================
   Dashboard Analytics
============================ */

export interface DashboardAnalytics {
  visitors: {
    month: string;
    value: number;
  }[];

  prayers: {
    month: string;
    value: number;
  }[];

  sermons: {
    month: string;
    value: number;
  }[];

  attendance: {
    name: string;
    value: number;
  }[];
}

export const getDashboardAnalytics =
  async (): Promise<DashboardAnalytics> => {
    const { data } = await api.get("/dashboard/analytics");
    return data.data;
  };

/* ============================
   Recent Activities
============================ */

export interface Activity {
  type:
    | "sermon"
    | "event"
    | "gallery"
    | "prayer"
    | "contact"
    | "donation";

  title: string;
  description: string;
  time: string;
}

export const getRecentActivities = async (): Promise<Activity[]> => {
  const { data } = await api.get("/dashboard/recent-activities");
  return data.data;
};

