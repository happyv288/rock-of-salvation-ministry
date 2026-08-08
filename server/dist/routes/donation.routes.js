"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const donation_controller_1 = require("../controllers/donation.controller");
const router = express_1.default.Router();
/* ---------------- Dashboard ---------------- */
router.get("/recent", donation_controller_1.getRecentDonations);
router.get("/stats", donation_controller_1.getDonationStats);
/* ---------------- Payment ---------------- */
router.post("/initialize/paystack", donation_controller_1.initializePaystack);
router.get("/verify/paystack/:reference", donation_controller_1.verifyPaystack);
router.post("/initialize/flutterwave", donation_controller_1.initializeFlutterwave);
router.get("/verify/flutterwave/:transactionId", donation_controller_1.verifyFlutterwave);
router.post("/:id/send-receipt", donation_controller_1.sendDonationReceipt);
/* ---------------- CRUD ---------------- */
router.get("/", donation_controller_1.getDonations);
router.get("/:id", donation_controller_1.getDonation);
router.post("/", donation_controller_1.createDonation);
router.put("/:id", donation_controller_1.updateDonation);
router.patch("/:id/status", donation_controller_1.updateDonationStatus);
router.delete("/:id", donation_controller_1.deleteDonation);
exports.default = router;
