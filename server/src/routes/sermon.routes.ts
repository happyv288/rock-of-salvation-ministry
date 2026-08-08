import { Router, Request, Response, NextFunction } from "express";
import streamifier from "streamifier";

import {
  createSermon,
  getSermons,
  getSermon,
  updateSermon,
  deleteSermon,
} from "../controllers/sermon.controller";

import { protect } from "../middleware/auth.middleware";
import uploadVideo from "../middleware/uploadVideo";
import cloudinary from "../config/cloudinary";

const router = Router();

// ========================================
// GET ALL SERMONS
// ========================================
router.get("/", getSermons);

// ========================================
// GET SINGLE SERMON
// ========================================
router.get("/:id", getSermon);

// ========================================
// UPLOAD SERMON VIDEO
// ========================================
router.post(
  "/upload-video",
  protect,
  uploadVideo.single("video"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const file = req.file;

      if (!file) {
        return res.status(400).json({
          success: false,
          message: "Please upload a video.",
        });
      }

      // Upload video to Cloudinary
      const result = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "rock-of-salvation/sermons",
            resource_type: "video",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          },
        );

        streamifier.createReadStream(file.buffer).pipe(stream);
      });

      return res.status(200).json({
        success: true,
        message: "Sermon video uploaded successfully.",
        videoUrl: result.secure_url,
        videoPublicId: result.public_id,
      });
    } catch (error) {
      console.error("Sermon video upload error:", error);
      next(error);
    }
  },
);

// ========================================
// CREATE SERMON
// ========================================
router.post("/", protect, createSermon);

// ========================================
// UPDATE SERMON
// ========================================
router.put("/:id", protect, updateSermon);

// ========================================
// DELETE SERMON
// ========================================
router.delete("/:id", protect, deleteSermon);

export default router;
