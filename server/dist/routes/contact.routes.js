"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const contact_controller_1 = require("../controllers/contact.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public
router.post("/", contact_controller_1.createContact);
// Protected
router.get("/", auth_middleware_1.protect, contact_controller_1.getContacts);
router.get("/:id", auth_middleware_1.protect, contact_controller_1.getContact);
router.put("/:id/read", auth_middleware_1.protect, contact_controller_1.markAsRead);
router.delete("/:id", auth_middleware_1.protect, contact_controller_1.deleteContact);
router.patch("/:id/status", auth_middleware_1.protect, contact_controller_1.updateContactStatus);
exports.default = router;
