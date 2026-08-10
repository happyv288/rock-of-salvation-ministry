import { Router } from "express";

import {
  getBranches,
  getBranch,
  createBranch,
  updateBranch,
  deleteBranch,
} from "../controllers/branch.controller";

import { protect, adminOnly } from "../middleware/auth.middleware";

const router = Router();

// Public
router.get("/", getBranches);
router.get("/:id", getBranch);

// Admin
router.post("/", createBranch);
router.put("/:id", updateBranch);
router.delete("/:id", deleteBranch);

// Admin routes
router.post("/", protect, adminOnly, createBranch);
router.put("/:id", protect, adminOnly, updateBranch);
router.delete("/:id", protect, adminOnly, deleteBranch);

export default router;
