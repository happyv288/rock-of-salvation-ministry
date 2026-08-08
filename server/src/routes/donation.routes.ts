import express from "express";

import {
  getDonations,
  getDonation,
  createDonation,
  updateDonation,
  updateDonationStatus,
  deleteDonation,
  getRecentDonations,
  getDonationStats,
  initializePaystack,
  verifyPaystack,
  initializeFlutterwave,
  verifyFlutterwave,
   sendDonationReceipt,
} from "../controllers/donation.controller";

const router = express.Router();

/* ---------------- Dashboard ---------------- */

router.get("/recent", getRecentDonations);
router.get("/stats", getDonationStats);

/* ---------------- Payment ---------------- */

router.post("/initialize/paystack", initializePaystack);

router.get("/verify/paystack/:reference", verifyPaystack);

router.post("/initialize/flutterwave", initializeFlutterwave);

router.get("/verify/flutterwave/:transactionId", verifyFlutterwave);
router.post(
  "/:id/send-receipt",
  sendDonationReceipt
);

/* ---------------- CRUD ---------------- */

router.get("/", getDonations);

router.get("/:id", getDonation);

router.post("/", createDonation);

router.put("/:id", updateDonation);

router.patch("/:id/status", updateDonationStatus);

router.delete("/:id", deleteDonation);

export default router;
