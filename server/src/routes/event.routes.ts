import { Router } from "express";

import {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/event.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public
router.get("/", getEvents);
router.get("/:id", getEvent);

// Protected
router.post("/", protect, createEvent);
router.put("/:id", protect, updateEvent);
router.delete("/:id", protect, deleteEvent);

export default router;
