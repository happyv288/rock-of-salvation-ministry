import api from "../api/axois";

export interface GalleryImage {
  _id?: string;
  title: string;
  description: string;
  category: string;
  image: string;
  featured: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Get all gallery images
export const getGallery = async (): Promise<GalleryImage[]> => {
  const { data } = await api.get("/gallery");
  return data;
};

// Get single gallery image
export const getGalleryImage = async (id: string): Promise<GalleryImage> => {
  const { data } = await api.get(`/gallery/${id}`);
  return data;
};

// Create gallery image
export const createGalleryImage = async (
  image: Omit<GalleryImage, "_id">
): Promise<GalleryImage> => {
  const { data } = await api.post("/gallery", image);
  return data;
};

// Update gallery image
export const updateGalleryImage = async (
  id: string,
  image: Partial<GalleryImage>,
): Promise<GalleryImage> => {
  const { data } = await api.put(`/gallery/${id}`, image);
  return data;
};

// Delete gallery image
export const deleteGalleryImage = async (id: string) => {
  const { data } = await api.delete(`/gallery/${id}`);
  return data;
};
