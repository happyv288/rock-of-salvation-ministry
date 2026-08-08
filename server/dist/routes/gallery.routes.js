"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const gallery_controller_1 = require("../controllers/gallery.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// Public Routes
router.get("/", gallery_controller_1.getGallery);
router.get("/:id", gallery_controller_1.getGalleryItem);
// Protected Routes
router.post("/", auth_middleware_1.protect, gallery_controller_1.createGallery);
router.put("/:id", auth_middleware_1.protect, gallery_controller_1.updateGallery);
router.delete("/:id", auth_middleware_1.protect, gallery_controller_1.deleteGallery);
exports.default = router;
