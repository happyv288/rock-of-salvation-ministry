"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMinistry = exports.updateMinistry = exports.getMinistryBySlug = exports.getMinistry = exports.getMinistries = exports.createMinistry = void 0;
const Ministry_1 = __importDefault(require("../models/Ministry"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
// Helper to generate slug
const generateSlug = (text) => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
};
// =======================
// Create Ministry
// =======================
exports.createMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.create({
        ...req.body,
        slug: generateSlug(req.body.name),
    });
    res.status(201).json({
        success: true,
        message: "Ministry created successfully.",
        data: ministry,
    });
});
// =======================
// Get All Ministries
// =======================
exports.getMinistries = (0, asyncHandler_1.default)(async (_req, res) => {
    const ministries = await Ministry_1.default.find().sort({
        createdAt: -1,
    });
    res.status(200).json({
        success: true,
        data: ministries,
    });
});
// =======================
// Get Ministry by ID
// =======================
exports.getMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.findById(req.params.id);
    if (!ministry) {
        res.status(404);
        throw new Error("Ministry not found");
    }
    res.status(200).json({
        success: true,
        data: ministry,
    });
});
// =======================
// Get Ministry by Slug
// =======================
exports.getMinistryBySlug = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.findOne({
        slug: req.params.slug,
    });
    if (!ministry) {
        res.status(404);
        throw new Error("Ministry not found");
    }
    res.status(200).json({
        success: true,
        data: ministry,
    });
});
// =======================
// Update Ministry
// =======================
exports.updateMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    if (req.body.name) {
        req.body.slug = generateSlug(req.body.name);
    }
    const ministry = await Ministry_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });
    if (!ministry) {
        res.status(404);
        throw new Error("Ministry not found");
    }
    res.status(200).json({
        success: true,
        message: "Ministry updated successfully.",
        data: ministry,
    });
});
// =======================
// Delete Ministry
// =======================
exports.deleteMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.findByIdAndDelete(req.params.id);
    if (!ministry) {
        res.status(404);
        throw new Error("Ministry not found");
    }
    res.status(200).json({
        success: true,
        message: "Ministry deleted successfully.",
    });
});
