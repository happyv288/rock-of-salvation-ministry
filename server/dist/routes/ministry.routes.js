"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ministry_controller_1 = require("../controllers/ministry.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public
router.get("/", ministry_controller_1.getMinistries);
router.get("/:id", ministry_controller_1.getMinistry);
// Protected
router.post("/", auth_middleware_1.protect, ministry_controller_1.createMinistry);
router.put("/:id", auth_middleware_1.protect, ministry_controller_1.updateMinistry);
router.delete("/:id", auth_middleware_1.protect, ministry_controller_1.deleteMinistry);
exports.default = router;
