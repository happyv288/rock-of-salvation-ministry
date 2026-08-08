"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePrayerRequest = exports.markAsPrayed = exports.getPrayerRequest = exports.getPrayerRequests = exports.createPrayerRequest = void 0;
const Prayer_1 = __importDefault(require("../models/Prayer"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
// Submit Prayer Request (Public)
exports.createPrayerRequest = (0, asyncHandler_1.default)(async (req, res) => {
    const prayer = await Prayer_1.default.create(req.body);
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
// Mark as Prayed
exports.markAsPrayed = (0, asyncHandler_1.default)(async (req, res) => {
    const prayer = await Prayer_1.default.findById(req.params.id);
    if (!prayer) {
        res.status(404);
        throw new Error("Prayer request not found");
    }
    prayer.prayed = true;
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
