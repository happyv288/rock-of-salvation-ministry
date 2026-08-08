"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMinistry = exports.updateMinistry = exports.getMinistry = exports.getMinistries = exports.createMinistry = void 0;
const Ministry_1 = __importDefault(require("../models/Ministry"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
// Create
exports.createMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.create(req.body);
    res.status(201).json(ministry);
});
// Get All
exports.getMinistries = (0, asyncHandler_1.default)(async (_req, res) => {
    const ministries = await Ministry_1.default.find().sort({ createdAt: -1 });
    res.json(ministries);
});
// Get One
exports.getMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.findById(req.params.id);
    if (!ministry) {
        res.status(404);
        throw new Error("Ministry not found");
    }
    res.json(ministry);
});
// Update
exports.updateMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    if (!ministry) {
        res.status(404);
        throw new Error("Ministry not found");
    }
    res.json(ministry);
});
// Delete
exports.deleteMinistry = (0, asyncHandler_1.default)(async (req, res) => {
    const ministry = await Ministry_1.default.findByIdAndDelete(req.params.id);
    if (!ministry) {
        res.status(404);
        throw new Error("Ministry not found");
    }
    res.json({
        message: "Ministry deleted successfully.",
    });
});
