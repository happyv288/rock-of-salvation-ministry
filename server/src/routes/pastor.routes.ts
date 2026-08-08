import { Router } from "express";

import {
  createPastor,
  getPastor,
  updatePastor,
  deletePastor,
} from "../controllers/pastor.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public
router.get("/", getPastor);

// Protected
router.post("/", protect, createPastor);
router.put("/", protect, updatePastor);
router.delete("/", protect, deletePastor);

export default router;
