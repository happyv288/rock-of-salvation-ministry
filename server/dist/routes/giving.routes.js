"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const giving_controller_1 = require("../controllers/giving.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public
router.get("/", giving_controller_1.getGivingMethods);
router.get("/:id", giving_controller_1.getGivingMethod);
// Protected
router.post("/", auth_middleware_1.protect, giving_controller_1.createGiving);
router.put("/:id", auth_middleware_1.protect, giving_controller_1.updateGiving);
router.delete("/:id", auth_middleware_1.protect, giving_controller_1.deleteGiving);
exports.default = router;
