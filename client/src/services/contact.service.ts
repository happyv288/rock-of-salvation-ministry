import api from "../api/axois";

export interface Contact {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "Unread" | "Pending" | "Replied";
  createdAt: string;
  updatedAt: string;
}

export const getContacts = async () => {
  const { data } = await api.get("/contacts");
  return data;
};

export const markContactAsRead = async (id: string) => {
  const { data } = await api.put(`/contacts/${id}/read`);
  return data;
};

export const deleteContact = async (id: string) => {
  await api.delete(`/contacts/${id}`);
};
export const getRecentContacts = async () => {
  const response = await api.get("/contact?limit=4");

  console.log("Recent Contacts:", response.data);

  return response.data;
};

export const updateContactStatus = async (id: string, status: string) => {
  const { data } = await api.patch(`/contacts/${id}/status`, { status });

  return data.data;
};
