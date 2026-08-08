"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const streamifier_1 = __importDefault(require("streamifier"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const os_1 = __importDefault(require("os"));
const upload_1 = __importDefault(require("../middleware/upload"));
const uploadVideo_1 = __importDefault(require("../middleware/uploadVideo"));
const cloudinary_1 = __importDefault(require("../config/cloudinary"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
/* =====================================================
   IMAGE UPLOAD
   POST /api/upload
===================================================== */
router.post("/", auth_middleware_1.protect, upload_1.default.single("image"), async (req, res, next) => {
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
        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary_1.default.uploader.upload_stream({
                folder: "rock-of-salvation",
                resource_type: "image",
            }, (error, result) => {
                if (error) {
                    console.error("CLOUDINARY IMAGE ERROR:", error);
                    reject(error);
                    return;
                }
                resolve(result);
            });
            streamifier_1.default.createReadStream(file.buffer).pipe(stream);
        });
        console.log("IMAGE UPLOAD SUCCESSFUL");
        console.log("IMAGE URL:", result.secure_url);
        return res.status(200).json({
            success: true,
            imageUrl: result.secure_url,
            publicId: result.public_id,
        });
    }
    catch (error) {
        console.error("IMAGE UPLOAD ERROR:", error);
        next(error);
    }
});
/* =====================================================
   VIDEO UPLOAD
   POST /api/upload/video
===================================================== */
router.post("/video", auth_middleware_1.protect, uploadVideo_1.default.single("video"), async (req, res, next) => {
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
        const tempDirectory = os_1.default.tmpdir();
        const safeFileName = `sermon-${Date.now()}-${Math.random()
            .toString(36)
            .substring(2)}.mp4`;
        tempFilePath = path_1.default.join(tempDirectory, safeFileName);
        console.log("CREATING TEMPORARY FILE:");
        console.log(tempFilePath);
        fs_1.default.writeFileSync(tempFilePath, file.buffer);
        console.log("TEMPORARY FILE CREATED");
        /* ---------------------------------------------
           Upload to Cloudinary
        --------------------------------------------- */
        console.log("STARTING CLOUDINARY LARGE VIDEO UPLOAD...");
        const result = await new Promise((resolve, reject) => {
            cloudinary_1.default.uploader.upload_large(tempFilePath, {
                folder: "rock-of-salvation/sermons",
                resource_type: "video",
                chunk_size: 20 * 1024 * 1024,
            }, (error, result) => {
                if (error) {
                    console.error("CLOUDINARY CALLBACK ERROR:", error);
                    reject(error);
                    return;
                }
                console.log("CLOUDINARY CALLBACK RESULT:");
                console.log(result);
                resolve(result);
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
            throw new Error("Cloudinary upload completed but no secure URL was returned.");
        }
        /* ---------------------------------------------
           Create video thumbnail
        --------------------------------------------- */
        const thumbnailUrl = cloudinary_1.default.url(result.public_id, {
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
            if (fs_1.default.existsSync(tempFilePath)) {
                fs_1.default.unlinkSync(tempFilePath);
                console.log("TEMPORARY FILE DELETED");
            }
        }
        catch (deleteError) {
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
    }
    catch (error) {
        console.error("====================================");
        console.error("VIDEO UPLOAD ERROR");
        console.error(error);
        console.error("====================================");
        /* ---------------------------------------------
           Delete temporary file after error
        --------------------------------------------- */
        try {
            if (tempFilePath && fs_1.default.existsSync(tempFilePath)) {
                fs_1.default.unlinkSync(tempFilePath);
                console.log("TEMPORARY FILE DELETED AFTER ERROR");
            }
        }
        catch (deleteError) {
            console.error("Could not delete temporary file:", deleteError);
        }
        next(error);
    }
});
exports.default = router;
