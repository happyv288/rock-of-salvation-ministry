"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.get("/dashboard", auth_middleware_1.protect, (req, res) => {
    res.json({
        success: true,
        message: "Welcome Admin!",
    });
});
exports.default = router;
