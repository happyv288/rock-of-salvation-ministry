import api from "../api/axois";

export interface Donation {
  _id: string;
  donor: string;
  email: string;
  phone?: string;
  category: string;
  amount: number;
  method: string;
  status: "Pending" | "Completed" | "Failed";
  transactionId?: string;
  anonymous?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Get all donations
export const getDonations = async (): Promise<Donation[]> => {
  const { data } = await api.get("/donations");
  return data.data;
};

// Get one donation
export const getDonation = async (id: string): Promise<Donation> => {
  const { data } = await api.get(`/donations/${id}`);
  return data.data;
};

// Create donation
export const createDonation = async (
  donation: Partial<Donation>,
): Promise<Donation> => {
  const { data } = await api.post("/donations", donation);
  return data.data;
};

// Update donation
export const updateDonation = async (
  id: string,
  donation: Partial<Donation>,
): Promise<Donation> => {
  const { data } = await api.put(`/donations/${id}`, donation);
  return data.data;
};

// Update donation status only
export const updateDonationStatus = async (
  id: string,
  status: string
) => {
  const { data } = await api.patch(
    `/donations/${id}/status`,
    { status }
  );

  return data;
};

// Delete donation
export const deleteDonation = async (id: string): Promise<void> => {
  await api.delete(`/donations/${id}`);
};

// Get recent donations (Dashboard)
export const getRecentDonations = async (): Promise<Donation[]> => {
  const { data } = await api.get("/donations/recent");
  return data.data;
};

// Get donation statistics
export const getDonationStats = async () => {
  const { data } = await api.get("/donations/stats");
  return data.data;
};



export const initializeDonation = async (payload: any) => {
  const { data } = await api.post("/donations/initialize", payload);
  return data;
};

export const sendDonationReceipt = async (
  id: string,
  data: {
    subject: string;
    message: string;
    sendCopy: boolean;
  }
) => {
  const response = await api.post(
    `/donations/${id}/send-receipt`,
    data
  );

  return response.data;
};

