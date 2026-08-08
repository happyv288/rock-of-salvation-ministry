"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteContact = exports.updateContactStatus = exports.markAsRead = exports.getContact = exports.getContacts = exports.createContact = void 0;
const Contact_1 = __importDefault(require("../models/Contact"));
const asyncHandler_1 = __importDefault(require("../utils/asyncHandler"));
const createNotification_1 = require("../utils/createNotification");
// Send Contact Message
exports.createContact = (0, asyncHandler_1.default)(async (req, res) => {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
        res.status(400);
        throw new Error("Name, email, subject and message are required.");
    }
    const contact = await Contact_1.default.create({
        name,
        email,
        phone: phone || "",
        subject,
        message,
        status: "Unread",
    });
    await (0, createNotification_1.createNotification)({
        title: "New Contact Message",
        message: `${contact.name} sent a contact message.`,
        type: "Contact",
        link: "/admin/contacts",
    });
    res.status(201).json({
        success: true,
        message: "Contact message submitted successfully.",
        data: contact,
    });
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
    contact.status = "Pending";
    await contact.save();
    res.json(contact);
});
const updateContactStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const contact = await Contact_1.default.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found",
            });
        }
        res.json({
            success: true,
            data: contact,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update status",
        });
    }
};
exports.updateContactStatus = updateContactStatus;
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
