"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGallery = exports.updateGallery = exports.getGalleryItem = exports.getGallery = exports.createGallery = void 0;
const Gallary_1 = __importDefault(require("../models/Gallary"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const createNotification_1 = require("../utils/createNotification");
// Create Gallery Item
exports.createGallery = (0, asyncHandler_1.default)(async (req, res) => {
    const gallery = await Gallary_1.default.create(req.body);
    await (0, createNotification_1.createNotification)({
        title: "New Gallery Photo",
        message: "A new photo has been added to the gallery.",
        type: "Event", // or add a Gallery type if you prefer
        link: "/admin/gallery",
    });
    res.status(201).json(gallery);
});
// Get All Gallery Items
exports.getGallery = (0, asyncHandler_1.default)(async (req, res) => {
    const gallery = await Gallary_1.default.find().sort({ createdAt: -1 });
    res.json(gallery);
});
// Get Single Gallery Item
exports.getGalleryItem = (0, asyncHandler_1.default)(async (req, res) => {
    const gallery = await Gallary_1.default.findById(req.params.id);
    if (!gallery) {
        res.status(404);
        throw new Error("Gallery item not found");
    }
    res.json(gallery);
});
// Update Gallery Item
exports.updateGallery = (0, asyncHandler_1.default)(async (req, res) => {
    const gallery = await Gallary_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    if (!gallery) {
        res.status(404);
        throw new Error("Gallery item not found");
    }
    res.json(gallery);
});
// Delete Gallery Item
exports.deleteGallery = (0, asyncHandler_1.default)(async (req, res) => {
    const gallery = await Gallary_1.default.findByIdAndDelete(req.params.id);
    if (!gallery) {
        res.status(404);
        throw new Error("Gallery item not found");
    }
    res.json({
        message: "Gallery item deleted successfully",
    });
});
