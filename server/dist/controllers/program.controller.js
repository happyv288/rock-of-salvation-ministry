"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProgram = exports.updateProgram = exports.getProgram = exports.getPrograms = exports.createProgram = void 0;
const Program_1 = __importDefault(require("../models/Program"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
// Create Program
exports.createProgram = (0, asyncHandler_1.default)(async (req, res) => {
    const program = await Program_1.default.create(req.body);
    res.status(201).json(program);
});
// Get All Programs
exports.getPrograms = (0, asyncHandler_1.default)(async (_req, res) => {
    const programs = await Program_1.default.find().sort({ createdAt: -1 });
    res.json(programs);
});
// Get Single Program
exports.getProgram = (0, asyncHandler_1.default)(async (req, res) => {
    const program = await Program_1.default.findById(req.params.id);
    if (!program) {
        res.status(404);
        throw new Error("Program not found");
    }
    res.json(program);
});
// Update Program
exports.updateProgram = (0, asyncHandler_1.default)(async (req, res) => {
    const program = await Program_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    if (!program) {
        res.status(404);
        throw new Error("Program not found");
    }
    res.json(program);
});
// Delete Program
exports.deleteProgram = (0, asyncHandler_1.default)(async (req, res) => {
    const program = await Program_1.default.findByIdAndDelete(req.params.id);
    if (!program) {
        res.status(404);
        throw new Error("Program not found");
    }
    res.json({
        message: "Program deleted successfully.",
    });
});
