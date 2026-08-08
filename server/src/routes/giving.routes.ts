import { Router } from "express";

import {
  createGiving,
  getGivingMethods,
  getGivingMethod,
  updateGiving,
  deleteGiving,
} from "../controllers/giving.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public
router.get("/", getGivingMethods);
router.get("/:id", getGivingMethod);

// Protected
router.post("/", protect, createGiving);
router.put("/:id", protect, updateGiving);
router.delete("/:id", protect, deleteGiving);

export default router;
