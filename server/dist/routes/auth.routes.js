"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public Routes
router.post("/register", auth_controller_1.registerAdmin);
router.post("/login", auth_controller_1.loginAdmin);
router.post("/forgot-password", auth_controller_1.forgotPassword);
router.post("/reset-password/:token", auth_controller_1.resetPassword);
// Protected Routes
router.put("/change-password", auth_middleware_1.protect, auth_middleware_1.adminOnly, auth_controller_1.changePassword);
router.post("/change-password", auth_middleware_1.protect, auth_controller_1.changePassword);
router.post("/forgot-password", auth_controller_1.forgotPassword);
router.post("/reset-password/:token", auth_controller_1.resetPassword);
exports.default = router;
