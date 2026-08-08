import { Request, Response } from "express";
import Prayer from "../models/Prayer";
import asyncHandler from "../utils/asyncHandler";
import { createNotification } from "../utils/createNotification";

// Submit Prayer Request (Public)
export const createPrayerRequest = asyncHandler(
  async (req: Request, res: Response) => {
    const prayer = await Prayer.create(req.body);
    await createNotification({
      title: "New Prayer Request",
      message: `${prayer.name} submitted a prayer request.`,
      type: "Prayer",
      link: "/admin/prayer-requests",
    });

    res.status(201).json(prayer);
  },
);

// Get All Requests (Admin)
export const getPrayerRequests = asyncHandler(
  async (_req: Request, res: Response) => {
    const prayers = await Prayer.find().sort({ createdAt: -1 });

    res.json(prayers);
  },
);

// Get Single Request
export const getPrayerRequest = asyncHandler(
  async (req: Request, res: Response) => {
    const prayer = await Prayer.findById(req.params.id);

    if (!prayer) {
      res.status(404);
      throw new Error("Prayer request not found");
    }

    res.json(prayer);
  },
);

export const getRecentPrayers = async (req: Request, res: Response) => {
  try {
    const prayers = await Prayer.find().sort({ createdAt: -1 }).limit(5);

    res.status(200).json({
      success: true,
      data: prayers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch prayer requests.",
    });
  }
};

export const updatePrayerStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const prayer = await Prayer.findById(req.params.id);

    if (!prayer) {
      res.status(404);
      throw new Error("Prayer request not found");
    }

    prayer.status = req.body.status;

    await prayer.save();

    res.json(prayer);
  },
);

// Delete
export const deletePrayerRequest = asyncHandler(
  async (req: Request, res: Response) => {
    const prayer = await Prayer.findByIdAndDelete(req.params.id);

    if (!prayer) {
      res.status(404);
      throw new Error("Prayer request not found");
    }

    res.json({
      message: "Prayer request deleted successfully.",
    });
  },
);
