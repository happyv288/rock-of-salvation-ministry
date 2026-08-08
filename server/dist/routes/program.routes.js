"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const program_controller_1 = require("../controllers/program.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public
router.get("/", program_controller_1.getPrograms);
router.get("/:id", program_controller_1.getProgram);
// Protected
router.post("/", auth_middleware_1.protect, program_controller_1.createProgram);
router.put("/:id", auth_middleware_1.protect, program_controller_1.updateProgram);
router.delete("/:id", auth_middleware_1.protect, program_controller_1.deleteProgram);
exports.default = router;
