import api from "../api/axois";

export interface Event {
  _id?: string;
  title: string;
  description: string;
  location: string;
  eventDate: string;
  eventTime: string;
  category: string;
  image?: string;
  featured: boolean;
}

export const getEvents = async (): Promise<Event[]> => {
  const { data } = await api.get("/events");

  return data.sort(
    (a: Event, b: Event) =>
      new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime(),
  );
};
export const getEvent = async (id: string): Promise<Event> => {
  const { data } = await api.get(`/events/${id}`);

  console.log("Single Event Response:", data);

  return data;
};

export const createEvent = async (event: Partial<Event>): Promise<Event> => {
  const { data } = await api.post("/events", event);
  return data.data;
};

export const updateEvent = async (
  id: string,
  event: Partial<Event>,
): Promise<Event> => {
  const { data } = await api.put(`/events/${id}`, event);
  return data.data;
};

export const deleteEvent = async (id: string) => {
  const { data } = await api.delete(`/events/${id}`);
  return data.data;
};
