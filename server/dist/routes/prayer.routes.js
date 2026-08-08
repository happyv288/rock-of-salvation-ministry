"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prayer_controller_1 = require("../controllers/prayer.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public
router.post("/", prayer_controller_1.createPrayerRequest);
// Protected
router.get("/", auth_middleware_1.protect, prayer_controller_1.getPrayerRequests);
router.get("/:id", auth_middleware_1.protect, prayer_controller_1.getPrayerRequest);
router.put("/:id/prayed", auth_middleware_1.protect, prayer_controller_1.markAsPrayed);
router.delete("/:id", auth_middleware_1.protect, prayer_controller_1.deletePrayerRequest);
exports.default = router;
