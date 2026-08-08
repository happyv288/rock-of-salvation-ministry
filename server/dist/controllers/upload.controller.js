"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImage = void 0;
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
exports.uploadImage = (0, asyncHandler_1.default)(async (req, res) => {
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
});
