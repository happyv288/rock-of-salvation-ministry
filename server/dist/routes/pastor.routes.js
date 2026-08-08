"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const pastor_controller_1 = require("../controllers/pastor.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public
router.get("/", pastor_controller_1.getPastor);
// Protected
router.post("/", auth_middleware_1.protect, pastor_controller_1.createPastor);
router.put("/", auth_middleware_1.protect, pastor_controller_1.updatePastor);
router.delete("/", auth_middleware_1.protect, pastor_controller_1.deletePastor);
exports.default = router;
