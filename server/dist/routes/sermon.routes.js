"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const streamifier_1 = __importDefault(require("streamifier"));
const sermon_controller_1 = require("../controllers/sermon.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const uploadVideo_1 = __importDefault(require("../middleware/uploadVideo"));
const cloudinary_1 = __importDefault(require("../config/cloudinary"));
const router = (0, express_1.Router)();
// ========================================
// GET ALL SERMONS
// ========================================
router.get("/", sermon_controller_1.getSermons);
// ========================================
// GET SINGLE SERMON
// ========================================
router.get("/:id", sermon_controller_1.getSermon);
// ========================================
// UPLOAD SERMON VIDEO
// ========================================
router.post("/upload-video", auth_middleware_1.protect, uploadVideo_1.default.single("video"), async (req, res, next) => {
    try {
        const file = req.file;
        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a video.",
            });
        }
        // Upload video to Cloudinary
        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary_1.default.uploader.upload_stream({
                folder: "rock-of-salvation/sermons",
                resource_type: "video",
            }, (error, result) => {
                if (error) {
                    reject(error);
                }
                else {
                    resolve(result);
                }
            });
            streamifier_1.default.createReadStream(file.buffer).pipe(stream);
        });
        return res.status(200).json({
            success: true,
            message: "Sermon video uploaded successfully.",
            videoUrl: result.secure_url,
            videoPublicId: result.public_id,
        });
    }
    catch (error) {
        console.error("Sermon video upload error:", error);
        next(error);
    }
});
// ========================================
// CREATE SERMON
// ========================================
router.post("/", auth_middleware_1.protect, sermon_controller_1.createSermon);
// ========================================
// UPDATE SERMON
// ========================================
router.put("/:id", auth_middleware_1.protect, sermon_controller_1.updateSermon);
// ========================================
// DELETE SERMON
// ========================================
router.delete("/:id", auth_middleware_1.protect, sermon_controller_1.deleteSermon);
exports.default = router;
