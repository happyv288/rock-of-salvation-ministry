"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGiving = exports.updateGiving = exports.getGivingMethod = exports.getGivingMethods = exports.createGiving = void 0;
const Giving_1 = __importDefault(require("../models/Giving"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const createNotification_1 = require("../utils/createNotification");
// Create
exports.createGiving = (0, asyncHandler_1.default)(async (req, res) => {
    const giving = await Giving_1.default.create(req.body);
    await (0, createNotification_1.createNotification)({
        title: "Giving Information Added",
        message: "New giving information has been added.",
        type: "Donation",
        link: "/admin/giving",
    });
    res.status(201).json(giving);
});
// Get All
exports.getGivingMethods = (0, asyncHandler_1.default)(async (_req, res) => {
    const methods = await Giving_1.default.find().sort({ createdAt: -1 });
    res.json(methods);
});
// Get One
exports.getGivingMethod = (0, asyncHandler_1.default)(async (req, res) => {
    const method = await Giving_1.default.findById(req.params.id);
    if (!method) {
        res.status(404);
        throw new Error("Giving method not found");
    }
    res.json(method);
});
// Update
exports.updateGiving = (0, asyncHandler_1.default)(async (req, res) => {
    const method = await Giving_1.default.findById(req.params.id);
    if (!method) {
        res.status(404);
        throw new Error("Giving method not found");
    }
    Object.assign(method, req.body);
    await method.save();
    res.json(method);
});
// Delete
exports.deleteGiving = (0, asyncHandler_1.default)(async (req, res) => {
    const method = await Giving_1.default.findByIdAndDelete(req.params.id);
    if (!method) {
        res.status(404);
        throw new Error("Giving method not found");
    }
    res.json({
        message: "Giving method deleted successfully.",
    });
});
