import { Router } from "express";
import { protect } from "../middleware/auth.middleware";

const router = Router();

router.get("/dashboard", protect, (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin!",
  });
});

export default router;
