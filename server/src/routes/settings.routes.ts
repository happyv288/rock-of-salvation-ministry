import { Router } from "express";
import {
  getSettings,
  updateSettings,
} from "../controllers/settings.controller";

const router = Router();

// Get website settings
router.get("/", getSettings);

// Update website settings
router.put("/", updateSettings);

export default router;