import { Router } from "express";
import {
  registerAdmin,
  loginAdmin,
  changePassword,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller";

import { protect, adminOnly } from "../middleware/auth.middleware";

const router = Router();

// Public Routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// Protected Routes
router.put("/change-password", protect, adminOnly, changePassword);
router.post("/change-password", protect, changePassword);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password/:token", resetPassword);

export default router;
