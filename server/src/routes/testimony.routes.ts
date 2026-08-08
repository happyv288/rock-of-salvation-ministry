import { Router } from "express";

import {
  approveTestimony,
  createTestimony,
  declineTestimony,
  deleteTestimony,
  featureTestimony,
  getAdminTestimonies,
  getPublicTestimonies,
  getTestimonyById,
  updateTestimony,
} from "../controllers/testimony.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

/* =====================================
   PUBLIC ROUTES
===================================== */

// Submit testimony
router.post("/", createTestimony);

// Get approved testimonies
router.get("/", getPublicTestimonies);

// Get single testimony
router.get("/:id", getTestimonyById);

/* =====================================
   ADMIN ROUTES
===================================== */

// Get all testimonies
router.get("/admin/all", protect, getAdminTestimonies);

// Update testimony
router.put("/:id", protect, updateTestimony);

// Approve testimony
router.patch("/:id/approve", protect, approveTestimony);

// Decline testimony
router.patch("/:id/decline", protect, declineTestimony);

// Feature / Unfeature testimony
router.patch("/:id/feature", protect, featureTestimony);

// Delete testimony
router.delete("/:id", protect, deleteTestimony);

export default router;
