import { Router } from "express";
import {
  createMinistry,
  getMinistries,
  getMinistry,
  getMinistryBySlug,
  updateMinistry,
  deleteMinistry,
} from "../controllers/ministry.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

// Get all ministries
router.get("/", getMinistries);

// Get ministry by slug (must come before /:id)
router.get("/slug/:slug", getMinistryBySlug);

// Get ministry by ID
router.get("/:id", getMinistry);

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

router.post("/", protect, createMinistry);

router.put("/:id", protect, updateMinistry);

router.delete("/:id", protect, deleteMinistry);

export default router;