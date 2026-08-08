"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ministry_controller_1 = require("../controllers/ministry.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
// Get all ministries
router.get("/", ministry_controller_1.getMinistries);
// Get ministry by slug (must come before /:id)
router.get("/slug/:slug", ministry_controller_1.getMinistryBySlug);
// Get ministry by ID
router.get("/:id", ministry_controller_1.getMinistry);
/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/
router.post("/", auth_middleware_1.protect, ministry_controller_1.createMinistry);
router.put("/:id", auth_middleware_1.protect, ministry_controller_1.updateMinistry);
router.delete("/:id", auth_middleware_1.protect, ministry_controller_1.deleteMinistry);
exports.default = router;
