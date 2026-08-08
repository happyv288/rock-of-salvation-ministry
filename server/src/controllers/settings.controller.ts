import { Request, Response } from "express";
import Settings from "../models/Settings";

// Get website settings
export const getSettings = async (
  req: Request,
  res: Response,
) => {
  try {
    let settings = await Settings.findOne();

    // Create default settings if none exist
    if (!settings) {
      settings = await Settings.create({
        churchName: "Rock of Salvation Worldwide Ministry",
      });
    }

    res.status(200).json(settings);
  } catch (error) {
    console.error("Get settings error:", error);

    res.status(500).json({
      message: "Failed to load settings",
    });
  }
};

// Update website settings
export const updateSettings = async (
  req: Request,
  res: Response,
) => {
  try {
    let settings = await Settings.findOne();

    // Create if it doesn't exist
    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }

    res.status(200).json(settings);
  } catch (error) {
    console.error("Update settings error:", error);

    res.status(500).json({
      message: "Failed to update settings",
    });
  }
};