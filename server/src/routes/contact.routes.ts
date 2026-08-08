import { Router } from "express";

import {
  createContact,
  getContacts,
  getContact,
  markAsRead,
  deleteContact,
  updateContactStatus,
} from "../controllers/contact.controller";

import { protect } from "../middleware/auth.middleware";

const router = Router();

// Public
router.post("/", createContact);

// Protected
router.get("/", protect, getContacts);
router.get("/:id", protect, getContact);
router.put("/:id/read", protect, markAsRead);
router.delete("/:id", protect, deleteContact);
router.patch("/:id/status", protect, updateContactStatus);

export default router;
