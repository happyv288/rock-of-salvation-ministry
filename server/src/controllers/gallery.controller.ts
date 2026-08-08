import { Request, Response } from "express";
import Gallery from "../models/Gallary";
import asyncHandler from "../utils/asyncHandler";
import { createNotification } from "../utils/createNotification";

// Create Gallery Item
export const createGallery = asyncHandler(
  async (req: Request, res: Response) => {
    const gallery = await Gallery.create(req.body);
    await createNotification({
      title: "New Gallery Photo",
      message: "A new photo has been added to the gallery.",
      type: "Event", // or add a Gallery type if you prefer
      link: "/admin/gallery",
    });

    res.status(201).json(gallery);
  },
);

// Get All Gallery Items
export const getGallery = asyncHandler(async (req: Request, res: Response) => {
  const gallery = await Gallery.find().sort({ createdAt: -1 });

  res.json(gallery);
});

// Get Single Gallery Item
export const getGalleryItem = asyncHandler(
  async (req: Request, res: Response) => {
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      res.status(404);
      throw new Error("Gallery item not found");
    }

    res.json(gallery);
  },
);

// Update Gallery Item
export const updateGallery = asyncHandler(
  async (req: Request, res: Response) => {
    const gallery = await Gallery.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!gallery) {
      res.status(404);
      throw new Error("Gallery item not found");
    }

    res.json(gallery);
  },
);

// Delete Gallery Item
export const deleteGallery = asyncHandler(
  async (req: Request, res: Response) => {
    const gallery = await Gallery.findByIdAndDelete(req.params.id);

    if (!gallery) {
      res.status(404);
      throw new Error("Gallery item not found");
    }

    res.json({
      message: "Gallery item deleted successfully",
    });
  },
);
