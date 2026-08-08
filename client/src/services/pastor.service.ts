import api from "../api/axois";

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface Pastor {
  _id?: string;

  name: string;
  title: string;
  image: string;

  introduction: string;
  biography: string;

  yearsInMinistry: number;
  churchesPlanted: number;
  countriesReached: number;
  booksWritten: number;

  scripture: string;
  verse: string;
  scriptureMessage: string;

  timeline: TimelineItem[];

  createdAt?: string;
  updatedAt?: string;
}

// Get Pastor
export const getPastor = async (): Promise<Pastor> => {
  const { data } = await api.get("/pastor");
  return data;
};

// Create or Update Pastor
export const savePastor = async (
  pastor: Pastor,
): Promise<Pastor> => {
  const { data } = await api.post("/pastor", pastor);
  return data;
};

// Update Pastor
export const updatePastor = async (
  pastor: Partial<Pastor>,
): Promise<Pastor> => {
  const { data } = await api.put("/pastor", pastor);
  return data;
};

// Delete Pastor
export const deletePastor = async () => {
  const { data } = await api.delete("/pastor");
  return data;
};