import api from "../api/axois";

export const getNextService = async () => {
  const { data } = await api.get("/events/next");
  return data.data;
};