"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePastor = exports.updatePastor = exports.getPastor = exports.createPastor = void 0;
const Pastor_1 = __importDefault(require("../models/Pastor"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
// Create or Update Pastor
exports.createPastor = (0, asyncHandler_1.default)(async (req, res) => {
    let pastor = await Pastor_1.default.findOne();
    if (pastor) {
        Object.assign(pastor, req.body);
        await pastor.save();
        return res.json(pastor);
    }
    pastor = await Pastor_1.default.create(req.body);
    res.status(201).json(pastor);
});
// Get Pastor
exports.getPastor = (0, asyncHandler_1.default)(async (_req, res) => {
    const pastor = await Pastor_1.default.findOne();
    if (!pastor) {
        res.status(404);
        throw new Error("Pastor not found");
    }
    res.json(pastor);
});
// Update Pastor
exports.updatePastor = (0, asyncHandler_1.default)(async (req, res) => {
    const pastor = await Pastor_1.default.findOne();
    if (!pastor) {
        res.status(404);
        throw new Error("Pastor not found");
    }
    Object.assign(pastor, req.body);
    await pastor.save();
    res.json(pastor);
});
// Delete Pastor
exports.deletePastor = (0, asyncHandler_1.default)(async (_req, res) => {
    const pastor = await Pastor_1.default.findOne();
    if (!pastor) {
        res.status(404);
        throw new Error("Pastor not found");
    }
    await pastor.deleteOne();
    res.json({
        message: "Pastor deleted successfully.",
    });
});
