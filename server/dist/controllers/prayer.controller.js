"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePrayerRequest = exports.updatePrayerStatus = exports.getRecentPrayers = exports.getPrayerRequest = exports.getPrayerRequests = exports.createPrayerRequest = void 0;
const Prayer_1 = __importDefault(require("../models/Prayer"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const createNotification_1 = require("../utils/createNotification");
// Submit Prayer Request (Public)
exports.createPrayerRequest = (0, asyncHandler_1.default)(async (req, res) => {
    const prayer = await Prayer_1.default.create(req.body);
    await (0, createNotification_1.createNotification)({
        title: "New Prayer Request",
        message: `${prayer.name} submitted a prayer request.`,
        type: "Prayer",
        link: "/admin/prayer-requests",
    });
    res.status(201).json(prayer);
});
// Get All Requests (Admin)
exports.getPrayerRequests = (0, asyncHandler_1.default)(async (_req, res) => {
    const prayers = await Prayer_1.default.find().sort({ createdAt: -1 });
    res.json(prayers);
});
// Get Single Request
exports.getPrayerRequest = (0, asyncHandler_1.default)(async (req, res) => {
    const prayer = await Prayer_1.default.findById(req.params.id);
    if (!prayer) {
        res.status(404);
        throw new Error("Prayer request not found");
    }
    res.json(prayer);
});
const getRecentPrayers = async (req, res) => {
    try {
        const prayers = await Prayer_1.default.find().sort({ createdAt: -1 }).limit(5);
        res.status(200).json({
            success: true,
            data: prayers,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch prayer requests.",
        });
    }
};
exports.getRecentPrayers = getRecentPrayers;
exports.updatePrayerStatus = (0, asyncHandler_1.default)(async (req, res) => {
    const prayer = await Prayer_1.default.findById(req.params.id);
    if (!prayer) {
        res.status(404);
        throw new Error("Prayer request not found");
    }
    prayer.status = req.body.status;
    await prayer.save();
    res.json(prayer);
});
// Delete
exports.deletePrayerRequest = (0, asyncHandler_1.default)(async (req, res) => {
    const prayer = await Prayer_1.default.findByIdAndDelete(req.params.id);
    if (!prayer) {
        res.status(404);
        throw new Error("Prayer request not found");
    }
    res.json({
        message: "Prayer request deleted successfully.",
    });
});
