import { Router } from "express";

import {
  createPrayerRequest,
  getPrayerRequests,
  getPrayerRequest,
  updatePrayerStatus,
  deletePrayerRequest,
  getRecentPrayers,
} from "../controllers/prayer.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public
router.post("/", createPrayerRequest);

// Protected
router.get("/", protect, getPrayerRequests);
router.get("/recent", protect, getRecentPrayers);
router.get("/:id", protect, getPrayerRequest);
router.put("/:id", protect, updatePrayerStatus);
router.delete("/:id", protect, deletePrayerRequest);

export default router;
