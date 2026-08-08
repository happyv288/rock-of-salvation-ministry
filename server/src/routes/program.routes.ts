import { Router } from "express";

import {
  createProgram,
  getPrograms,
  getProgram,
  updateProgram,
  deleteProgram,
} from "../controllers/program.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public
router.get("/", getPrograms);
router.get("/:id", getProgram);

// Protected
router.post("/", protect, createProgram);
router.put("/:id", protect, updateProgram);
router.delete("/:id", protect, deleteProgram);

export default router;
