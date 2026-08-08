import { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";

export const uploadImage = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.file) {
      res.status(400);
      throw new Error("No image file uploaded.");
    }

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    res.status(200).json({
      success: true,
      message: "Image uploaded successfully.",
      url: imageUrl,
    });
  },
);