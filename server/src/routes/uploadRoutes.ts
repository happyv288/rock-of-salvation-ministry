import { Router, Request, Response, NextFunction } from "express";
import streamifier from "streamifier";
import fs from "fs";
import path from "path";
import os from "os";

import upload from "../middleware/upload";
import uploadVideo from "../middleware/uploadVideo";

import cloudinary from "../config/cloudinary";
import { protect } from "../middleware/auth.middleware";

const router = Router();

/* =====================================================
   IMAGE UPLOAD
   POST /api/upload
===================================================== */

router.post(
  "/",
  protect,
  upload.single("image"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log("IMAGE UPLOAD REQUEST");

      const file = req.file;

      if (!file) {
        return res.status(400).json({
          message: "Please upload an image.",
        });
      }

      if (!file.mimetype.startsWith("image/")) {
        return res.status(400).json({
          message: "Only image files are allowed.",
        });
      }

      const result: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "rock-of-salvation",
            resource_type: "image",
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

      console.log("IMAGE UPLOAD SUCCESSFUL");
      console.log("IMAGE URL:", result.secure_url);

      return res.status(200).json({
        success: true,
        imageUrl: result.secure_url,
        publicId: result.public_id,
      });
    } catch (error) {
      console.error("IMAGE UPLOAD ERROR:", error);
      next(error);
    }
  },
);

/* =====================================================
   VIDEO UPLOAD
   POST /api/upload/video
===================================================== */

router.post(
  "/video",
  protect,
  uploadVideo.single("video"),
  async (req: Request, res: Response, next: NextFunction) => {
    let tempFilePath = "";

    try {
      console.log("====================================");
      console.log("VIDEO UPLOAD REQUEST");
      console.log("====================================");

      const file = req.file;

      if (!file) {
        console.log("NO VIDEO FILE RECEIVED");

        return res.status(400).json({
          message: "Please upload a video.",
        });
      }

      console.log("Filename:", file.originalname);
      console.log("Mimetype:", file.mimetype);
      console.log("Size:", file.size);

      /* ---------------------------------------------
         Validate video
      --------------------------------------------- */

      if (!file.mimetype.startsWith("video/")) {
        return res.status(400).json({
          message: "Only video files are allowed.",
        });
      }

      /* ---------------------------------------------
         Maximum 200MB
      --------------------------------------------- */

      if (file.size > 200 * 1024 * 1024) {
        return res.status(400).json({
          message: "Video must be less than 200MB.",
        });
      }

      /* ---------------------------------------------
         Create temporary file
      --------------------------------------------- */

      const tempDirectory = os.tmpdir();

      const safeFileName = `sermon-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2)}.mp4`;

      tempFilePath = path.join(tempDirectory, safeFileName);

      console.log("CREATING TEMPORARY FILE:");
      console.log(tempFilePath);

      fs.writeFileSync(tempFilePath, file.buffer);

      console.log("TEMPORARY FILE CREATED");

      /* ---------------------------------------------
         Upload to Cloudinary
      --------------------------------------------- */

      console.log("STARTING CLOUDINARY LARGE VIDEO UPLOAD...");

      const result: any = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_large(
          tempFilePath,
          {
            folder: "rock-of-salvation/sermons",
            resource_type: "video",
            chunk_size: 20 * 1024 * 1024,
          },
          (error: any, result: any) => {
            if (error) {
              console.error("CLOUDINARY CALLBACK ERROR:", error);
              reject(error);
              return;
            }

            console.log("CLOUDINARY CALLBACK RESULT:");
            console.log(result);

            resolve(result);
          },
        );

        uploadStream.on("error", (error: any) => {
          console.error("CLOUDINARY STREAM ERROR:", error);
          reject(error);
        });
      });

      console.log("====================================");
      console.log("VIDEO UPLOAD SUCCESSFUL");
      console.log("====================================");

      console.log("SECURE URL:", result.secure_url);
      console.log("PUBLIC ID:", result.public_id);

      /* ---------------------------------------------
         Make sure URL exists
      --------------------------------------------- */

      if (!result?.secure_url) {
        throw new Error(
          "Cloudinary upload completed but no secure URL was returned.",
        );
      }

      /* ---------------------------------------------
         CREATE VIDEO THUMBNAIL
         
         This does NOT upload another file.
         Cloudinary generates the image automatically
         from the uploaded video.
      --------------------------------------------- */

      const thumbnailUrl = cloudinary.url(result.public_id, {
        resource_type: "video",
        type: "upload",
        secure: true,
        format: "jpg",
        transformation: [
          {
            so: 2,
          },
        ],
      });

      console.log("VIDEO THUMBNAIL URL:", thumbnailUrl);

      /* ---------------------------------------------
         Delete temporary file
      --------------------------------------------- */

      try {
        if (fs.existsSync(tempFilePath)) {
          fs.unlinkSync(tempFilePath);
          console.log("TEMPORARY FILE DELETED");
        }
      } catch (deleteError) {
        console.error("Could not delete temporary video file:", deleteError);
      }

      /* ---------------------------------------------
         Return response to frontend
      --------------------------------------------- */

      return res.status(200).json({
        success: true,
        message: "Video uploaded successfully.",
        videoUrl: result.secure_url,
        thumbnail: thumbnailUrl,
        publicId: result.public_id,
      });
    } catch (error) {
      console.error("====================================");
      console.error("VIDEO UPLOAD ERROR");
      console.error(error);
      console.error("====================================");

      /* ---------------------------------------------
         Delete temporary file after error
      --------------------------------------------- */

      try {
        if (tempFilePath && fs.existsSync(tempFilePath)) {
          fs.unlinkSync(tempFilePath);
          console.log("TEMPORARY FILE DELETED AFTER ERROR");
        }
      } catch (deleteError) {
        console.error("Could not delete temporary file:", deleteError);
      }

      next(error);
    }
  },
);

export default router;