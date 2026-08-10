import api from "../api/axois";

export interface Branch {
  _id?: string;

  name: string;
  address: string;
  serviceTime: string;

  pastorName?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;

  mapLink?: string;
  image?: string;
  description?: string;

  isMainBranch: boolean;
  isActive: boolean;

  createdAt?: string;
  updatedAt?: string;
}

export type BranchPayload = Omit<Branch, "_id" | "createdAt" | "updatedAt">;

// =====================================================
// GET ALL BRANCHES
// =====================================================

export const getBranches = async (): Promise<Branch[]> => {
  const { data } = await api.get("/branches");

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  return [];
};

// =====================================================
// GET SINGLE BRANCH
// =====================================================

export const getBranch = async (id: string): Promise<Branch> => {
  const { data } = await api.get(`/branches/${id}`);

  return data?.data ?? data;
};

// =====================================================
// CREATE BRANCH
// =====================================================

export const createBranch = async (branch: BranchPayload): Promise<Branch> => {
  const { data } = await api.post("/branches", branch);

  return data?.data ?? data;
};

// =====================================================
// UPDATE BRANCH
// =====================================================

export const updateBranch = async (
  id: string,
  branch: Partial<BranchPayload>,
): Promise<Branch> => {
  const { data } = await api.put(`/branches/${id}`, branch);

  return data?.data ?? data;
};

// =====================================================
// DELETE BRANCH
// =====================================================

export const deleteBranch = async (id: string): Promise<void> => {
  await api.delete(`/branches/${id}`);
};
