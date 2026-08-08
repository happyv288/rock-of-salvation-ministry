"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNextService = exports.deleteEvent = exports.updateEvent = exports.getEvent = exports.getEvents = exports.createEvent = void 0;
const Event_1 = __importDefault(require("../models/Event"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const createNotification_1 = require("../utils/createNotification");
// Create Event
exports.createEvent = (0, asyncHandler_1.default)(async (req, res) => {
    const event = await Event_1.default.create(req.body);
    await (0, createNotification_1.createNotification)({
        title: "New Event Created",
        message: event.title,
        type: "Event",
        link: "/admin/events",
    });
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
const getNextService = async (req, res) => {
    try {
        const now = new Date();
        const service = await Event_1.default.findOne({
            eventDate: { $gte: now },
        }).sort({ eventDate: 1 });
        res.status(200).json({
            success: true,
            data: service,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch next service.",
        });
    }
};
exports.getNextService = getNextService;
