"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const notification_controller_1 = require("../controllers/notification.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// All routes are protected (Admin only)
router.get("/", auth_middleware_1.protect, notification_controller_1.getNotifications);
router.get("/recent", auth_middleware_1.protect, notification_controller_1.getRecentNotifications);
router.get("/unread-count", auth_middleware_1.protect, notification_controller_1.getUnreadCount);
router.put("/mark-all-read", auth_middleware_1.protect, notification_controller_1.markAllNotificationsRead);
router.put("/:id/read", auth_middleware_1.protect, notification_controller_1.markNotificationRead);
router.delete("/:id", auth_middleware_1.protect, notification_controller_1.deleteNotification);
router.delete("/", auth_middleware_1.protect, notification_controller_1.clearNotifications);
exports.default = router;
