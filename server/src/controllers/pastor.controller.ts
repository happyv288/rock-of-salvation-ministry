import { Request, Response } from "express";
import Pastor from "../models/Pastor";
import asyncHandler from "../utils/asyncHandler";

// Create or Update Pastor
export const createPastor = asyncHandler(
  async (req: Request, res: Response) => {
    let pastor = await Pastor.findOne();

    if (pastor) {
      Object.assign(pastor, req.body);
      await pastor.save();

      return res.json(pastor);
    }

    pastor = await Pastor.create(req.body);

    res.status(201).json(pastor);
  },
);

// Get Pastor
export const getPastor = asyncHandler(async (_req: Request, res: Response) => {
  const pastor = await Pastor.findOne();

  if (!pastor) {
    res.status(404);
    throw new Error("Pastor not found");
  }

  res.json(pastor);
});

// Update Pastor
export const updatePastor = asyncHandler(
  async (req: Request, res: Response) => {
    const pastor = await Pastor.findOne();

    if (!pastor) {
      res.status(404);
      throw new Error("Pastor not found");
    }

    Object.assign(pastor, req.body);

    await pastor.save();

    res.json(pastor);
  },
);

// Delete Pastor
export const deletePastor = asyncHandler(
  async (_req: Request, res: Response) => {
    const pastor = await Pastor.findOne();

    if (!pastor) {
      res.status(404);
      throw new Error("Pastor not found");
    }

    await pastor.deleteOne();

    res.json({
      message: "Pastor deleted successfully.",
    });
  },
);
