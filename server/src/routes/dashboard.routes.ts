import { Router } from "express";
import {
  getDashboardStats,
  getDashboardAnalytics,
  getRecentActivities,
} from "../controllers/dashboard.controller";

import {
  protect,
  adminOnly,
} from "../middleware/auth.middleware";

const router = Router();

router.get("/", protect, adminOnly, getDashboardStats);

router.get(
  "/analytics",
  protect,
  adminOnly,
  getDashboardAnalytics
);

router.get(
  "/recent-activities",
  protect,
  adminOnly,
  getRecentActivities
);

export default router;