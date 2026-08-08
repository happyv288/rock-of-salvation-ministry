"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const testimony_controller_1 = require("../controllers/testimony.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
/* =====================================
   PUBLIC ROUTES
===================================== */
// Submit testimony
router.post("/", testimony_controller_1.createTestimony);
// Get approved testimonies
router.get("/", testimony_controller_1.getPublicTestimonies);
// Get single testimony
router.get("/:id", testimony_controller_1.getTestimonyById);
/* =====================================
   ADMIN ROUTES
===================================== */
// Get all testimonies
router.get("/admin/all", auth_middleware_1.protect, testimony_controller_1.getAdminTestimonies);
// Update testimony
router.put("/:id", auth_middleware_1.protect, testimony_controller_1.updateTestimony);
// Approve testimony
router.patch("/:id/approve", auth_middleware_1.protect, testimony_controller_1.approveTestimony);
// Decline testimony
router.patch("/:id/decline", auth_middleware_1.protect, testimony_controller_1.declineTestimony);
// Feature / Unfeature testimony
router.patch("/:id/feature", auth_middleware_1.protect, testimony_controller_1.featureTestimony);
// Delete testimony
router.delete("/:id", auth_middleware_1.protect, testimony_controller_1.deleteTestimony);
exports.default = router;
