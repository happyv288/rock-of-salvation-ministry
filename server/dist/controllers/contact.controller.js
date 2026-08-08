"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteContact = exports.markAsRead = exports.getContact = exports.getContacts = exports.createContact = void 0;
const Contact_1 = __importDefault(require("../models/Contact"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
// Send Contact Message
exports.createContact = (0, asyncHandler_1.default)(async (req, res) => {
    const contact = await Contact_1.default.create(req.body);
    res.status(201).json(contact);
});
// Get All Messages
exports.getContacts = (0, asyncHandler_1.default)(async (_req, res) => {
    const contacts = await Contact_1.default.find().sort({ createdAt: -1 });
    res.json(contacts);
});
// Get Single Message
exports.getContact = (0, asyncHandler_1.default)(async (req, res) => {
    const contact = await Contact_1.default.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Message not found");
    }
    res.json(contact);
});
// Mark As Read
exports.markAsRead = (0, asyncHandler_1.default)(async (req, res) => {
    const contact = await Contact_1.default.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Message not found");
    }
    contact.read = true;
    await contact.save();
    res.json(contact);
});
// Delete Message
exports.deleteContact = (0, asyncHandler_1.default)(async (req, res) => {
    const contact = await Contact_1.default.findByIdAndDelete(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Message not found");
    }
    res.json({
        message: "Contact message deleted successfully.",
    });
});
