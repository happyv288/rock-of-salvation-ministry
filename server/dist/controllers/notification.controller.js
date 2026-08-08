"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearNotifications = exports.deleteNotification = exports.markAllNotificationsRead = exports.markNotificationRead = exports.getUnreadCount = exports.getRecentNotifications = exports.getNotifications = void 0;
const Notification_1 = __importDefault(require("../models/Notification"));
// Get all UNREAD notifications
const getNotifications = async (req, res) => {
    try {
        const notifications = await Notification_1.default.find({
            read: false,
        }).sort({
            createdAt: -1,
        });
        res.status(200).json({
            success: true,
            data: notifications,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch notifications.",
        });
    }
};
exports.getNotifications = getNotifications;
// Get latest UNREAD notifications (Bell)
const getRecentNotifications = async (req, res) => {
    try {
        const notifications = await Notification_1.default.find({
            read: false,
        })
            .sort({
            createdAt: -1,
        })
            .limit(10);
        res.status(200).json({
            success: true,
            data: notifications,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch notifications.",
        });
    }
};
exports.getRecentNotifications = getRecentNotifications;
// Get unread count
const getUnreadCount = async (req, res) => {
    try {
        const count = await Notification_1.default.countDocuments({
            read: false,
        });
        res.status(200).json({
            success: true,
            count,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch unread count.",
        });
    }
};
exports.getUnreadCount = getUnreadCount;
// Mark notification as read
const markNotificationRead = async (req, res) => {
    try {
        const notification = await Notification_1.default.findByIdAndUpdate(req.params.id, {
            read: true,
        }, {
            new: true,
        });
        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found.",
            });
        }
        res.status(200).json({
            success: true,
            message: "Notification marked as read.",
            data: notification,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update notification.",
        });
    }
};
exports.markNotificationRead = markNotificationRead;
// Mark all notifications as read
const markAllNotificationsRead = async (req, res) => {
    try {
        await Notification_1.default.updateMany({
            read: false,
        }, {
            read: true,
        });
        res.status(200).json({
            success: true,
            message: "All notifications marked as read.",
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update notifications.",
        });
    }
};
exports.markAllNotificationsRead = markAllNotificationsRead;
// Delete notification
const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification_1.default.findByIdAndDelete(req.params.id);
        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found.",
            });
        }
        res.status(200).json({
            success: true,
            message: "Notification deleted successfully.",
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete notification.",
        });
    }
};
exports.deleteNotification = deleteNotification;
// Clear all notifications
const clearNotifications = async (req, res) => {
    try {
        await Notification_1.default.deleteMany({});
        res.status(200).json({
            success: true,
            message: "All notifications cleared.",
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to clear notifications.",
        });
    }
};
exports.clearNotifications = clearNotifications;
