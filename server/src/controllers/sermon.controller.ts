import { Request, Response } from "express";
import Sermon from "../models/Sermon";
import { createNotification } from "../utils/createNotification";

// ======================================================
// CREATE SERMON
// ======================================================
export const createSermon = async (req: Request, res: Response) => {
  try {
    const {
      title,
      speaker,
      description,
      scripture,
      category,
      youtubeUrl,
      videoUrl,
      audioUrl,
      thumbnail,
      featured,
      sermonDate,
    } = req.body;

    // Basic validation
    if (
      !title ||
      !speaker ||
      !description ||
      !scripture ||
      !category ||
      !sermonDate
    ) {
      return res.status(400).json({
        message: "Please provide all required sermon information.",
      });
    }

    const sermon = await Sermon.create({
      title,
      speaker,
      description,
      scripture,
      category,

      // Optional video/audio fields
      youtubeUrl: youtubeUrl || "",
      videoUrl: videoUrl || "",
      audioUrl: audioUrl || "",
      thumbnail: thumbnail || "",

      featured: Boolean(featured),
      sermonDate,
    });
    await createNotification({
      title: "New Sermon",
      message: `"${sermon.title}" has been published.`,
      type: "Sermon",
      link: "/admin/sermons",
    });
    return res.status(201).json(sermon);
  } catch (error) {
    console.error("Create sermon error:", error);

    return res.status(500).json({
      message: "Unable to create sermon.",
    });
  }
};

// ======================================================
// GET ALL SERMONS
// ======================================================
export const getSermons = async (req: Request, res: Response) => {
  try {
    const sermons = await Sermon.find().sort({
      sermonDate: -1,
    });

    return res.status(200).json(sermons);
  } catch (error) {
    console.error("Get sermons error:", error);

    return res.status(500).json({
      message: "Unable to fetch sermons.",
    });
  }
};

// ======================================================
// GET SINGLE SERMON
// ======================================================
export const getSermon = async (req: Request, res: Response) => {
  try {
    const sermon = await Sermon.findById(req.params.id);

    if (!sermon) {
      return res.status(404).json({
        message: "Sermon not found.",
      });
    }

    return res.status(200).json(sermon);
  } catch (error) {
    console.error("Get sermon error:", error);

    return res.status(500).json({
      message: "Unable to fetch sermon.",
    });
  }
};

// ======================================================
// UPDATE SERMON
// ======================================================
export const updateSermon = async (req: Request, res: Response) => {
  try {
    const {
      title,
      speaker,
      description,
      scripture,
      category,
      youtubeUrl,
      videoUrl,
      audioUrl,
      thumbnail,
      featured,
      sermonDate,
    } = req.body;

    const sermon = await Sermon.findByIdAndUpdate(
      req.params.id,
      {
        title,
        speaker,
        description,
        scripture,
        category,

        // Optional media
        youtubeUrl: youtubeUrl || "",
        videoUrl: videoUrl || "",
        audioUrl: audioUrl || "",
        thumbnail: thumbnail || "",

        featured: Boolean(featured),
        sermonDate,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!sermon) {
      return res.status(404).json({
        message: "Sermon not found.",
      });
    }

    return res.status(200).json(sermon);
  } catch (error) {
    console.error("Update sermon error:", error);

    return res.status(500).json({
      message: "Unable to update sermon.",
    });
  }
};

// ======================================================
// DELETE SERMON
// ======================================================
export const deleteSermon = async (req: Request, res: Response) => {
  try {
    const sermon = await Sermon.findByIdAndDelete(req.params.id);

    if (!sermon) {
      return res.status(404).json({
        message: "Sermon not found.",
      });
    }

    return res.status(200).json({
      message: "Sermon deleted successfully.",
    });
  } catch (error) {
    console.error("Delete sermon error:", error);

    return res.status(500).json({
      message: "Unable to delete sermon.",
    });
  }
};
