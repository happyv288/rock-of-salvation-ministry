"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEvent = exports.updateEvent = exports.getEvent = exports.getEvents = exports.createEvent = void 0;
const Event_1 = __importDefault(require("../models/Event"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
// Create Event
exports.createEvent = (0, asyncHandler_1.default)(async (req, res) => {
    const event = await Event_1.default.create(req.body);
    res.status(201).json(event);
});
// Get All Events
exports.getEvents = (0, asyncHandler_1.default)(async (req, res) => {
    const events = await Event_1.default.find().sort({ eventDate: 1 });
    res.json(events);
});
// Get Single Event
exports.getEvent = (0, asyncHandler_1.default)(async (req, res) => {
    const event = await Event_1.default.findById(req.params.id);
    if (!event) {
        res.status(404);
        throw new Error("Event not found");
    }
    res.json(event);
});
// Update Event
exports.updateEvent = (0, asyncHandler_1.default)(async (req, res) => {
    const event = await Event_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    if (!event) {
        res.status(404);
        throw new Error("Event not found");
    }
    res.json(event);
});
// Delete Event
exports.deleteEvent = (0, asyncHandler_1.default)(async (req, res) => {
    const event = await Event_1.default.findByIdAndDelete(req.params.id);
    if (!event) {
        res.status(404);
        throw new Error("Event not found");
    }
    res.json({
        message: "Event deleted successfully",
    });
});
