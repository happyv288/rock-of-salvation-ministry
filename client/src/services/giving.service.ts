import api from "../api/axois";

export interface Giving {
  _id: string;
  title: string;
  bankName: string;
  ussdCode?: string;
  accountName: string;
  accountNumber: string;
  paymentLink?: string;
  qrCode?: string;
  description?: string;
  active: boolean;
}

/* =====================================
   Giving Management (Admin)
===================================== */

// Get all giving methods
export const getGivingMethods = async (): Promise<Giving[]> => {
  const { data } = await api.get("/giving");
  return data;
};

// Get one giving method
export const getGivingMethod = async (id: string): Promise<Giving> => {
  const { data } = await api.get(`/giving/${id}`);
  return data;
};

// Create giving method
export const createGivingMethod = async (
  giving: Omit<Giving, "_id">,
): Promise<Giving> => {
  const { data } = await api.post("/giving", giving);
  return data;
};

// Update giving method
export const updateGivingMethod = async (
  id: string,
  giving: Partial<Giving>,
): Promise<Giving> => {
  const { data } = await api.put(`/giving/${id}`, giving);
  return data;
};

// Delete giving method
export const deleteGivingMethod = async (
  id: string,
): Promise<{ message: string }> => {
  const { data } = await api.delete(`/giving/${id}`);
  return data;
};

/* =====================================
   Donation Payments
===================================== */

export interface DonationPayload {
  donor: string;
  email: string;
  phone: string;
  amount: number;
  category: string;
  anonymous: boolean;
  method: string;
}

// Initialize Paystack Payment
export const initializePaystack = async (payload: DonationPayload) => {
  const { data } = await api.post("/donations/initialize/paystack", payload);

  return data;
};

// Initialize Flutterwave Payment
export const initializeFlutterwave = async (payload: DonationPayload) => {
  const { data } = await api.post("/donations/initialize/flutterwave", payload);

  return data;
};

// Record Bank Transfer Donation
export const createBankTransferDonation = async (payload: DonationPayload) => {
  const { data } = await api.post("/donations", {
    ...payload,
    method: "Bank Transfer",
    status: "Pending",
  });

  return data;
};

// Record USSD Donation
export const createUSSDDonation = async (payload: DonationPayload) => {
  const { data } = await api.post("/donations", {
    ...payload,
    method: "USSD",
    status: "Pending",
  });

  return data;
};
export const verifyPaystack = async (reference: string) => {
  const { data } = await api.get(`/donations/verify/paystack/${reference}`);

  return data;
};

export const verifyFlutterwave = async (transactionId: string) => {
  const { data } = await api.get(
    `/donations/verify/flutterwave/${transactionId}`,
  );

  return data;
};
