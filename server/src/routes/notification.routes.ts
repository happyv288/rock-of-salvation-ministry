import { Router } from "express";

import {
  getNotifications,
  getRecentNotifications,
  getUnreadCount,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
  clearNotifications,
} from "../controllers/notification.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// All routes are protected (Admin only)
router.get("/", protect, getNotifications);

router.get("/recent", protect, getRecentNotifications);

router.get("/unread-count", protect, getUnreadCount);

router.put("/mark-all-read", protect, markAllNotificationsRead);

router.put("/:id/read", protect, markNotificationRead);

router.delete("/:id", protect, deleteNotification);

router.delete("/", protect, clearNotifications);

export default router;
