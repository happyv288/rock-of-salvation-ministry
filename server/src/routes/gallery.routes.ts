import { Router } from "express";

import {
  createGallery,
  getGallery,
  getGalleryItem,
  updateGallery,
  deleteGallery,
} from "../controllers/gallery.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public Routes
router.get("/", getGallery);
router.get("/:id", getGalleryItem);

// Protected Routes
router.post("/", protect, createGallery);
router.put("/:id", protect, updateGallery);
router.delete("/:id", protect, deleteGallery);

export default router;
