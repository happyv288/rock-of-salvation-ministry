"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTestimony = exports.featureTestimony = exports.declineTestimony = exports.approveTestimony = exports.updateTestimony = exports.getTestimonyById = exports.getAdminTestimonies = exports.getPublicTestimonies = exports.createTestimony = void 0;
const testimony_model_1 = __importDefault(require("../models/testimony.model"));
/* =====================================
   CREATE TESTIMONY
===================================== */
const createTestimony = async (req, res) => {
    try {
        const testimony = await testimony_model_1.default.create({
            ...req.body,
            status: "pending",
            featured: false,
        });
        res.status(201).json({
            success: true,
            message: "Testimony submitted successfully.",
            data: testimony,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to submit testimony.",
            error: error.message,
        });
    }
};
exports.createTestimony = createTestimony;
/* =====================================
   GET PUBLIC TESTIMONIES
===================================== */
const getPublicTestimonies = async (req, res) => {
    try {
        const testimonies = await testimony_model_1.default.find({
            status: "approved",
        }).sort({
            featured: -1,
            createdAt: -1,
        });
        res.status(200).json({
            success: true,
            count: testimonies.length,
            data: testimonies,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch testimonies.",
            error: error.message,
        });
    }
};
exports.getPublicTestimonies = getPublicTestimonies;
/* =====================================
   GET ALL TESTIMONIES (ADMIN)
===================================== */
const getAdminTestimonies = async (req, res) => {
    try {
        const testimonies = await testimony_model_1.default.find().sort({
            createdAt: -1,
        });
        res.status(200).json({
            success: true,
            count: testimonies.length,
            data: testimonies,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch testimonies.",
            error: error.message,
        });
    }
};
exports.getAdminTestimonies = getAdminTestimonies;
/* =====================================
   GET SINGLE TESTIMONY
===================================== */
const getTestimonyById = async (req, res) => {
    try {
        const testimony = await testimony_model_1.default.findById(req.params.id);
        if (!testimony) {
            res.status(404).json({
                success: false,
                message: "Testimony not found.",
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: testimony,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch testimony.",
            error: error.message,
        });
    }
};
exports.getTestimonyById = getTestimonyById;
/* =====================================
   UPDATE TESTIMONY
===================================== */
const updateTestimony = async (req, res) => {
    try {
        const testimony = await testimony_model_1.default.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!testimony) {
            res.status(404).json({
                success: false,
                message: "Testimony not found.",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Testimony updated successfully.",
            data: testimony,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update testimony.",
            error: error.message,
        });
    }
};
exports.updateTestimony = updateTestimony;
/* =====================================
   APPROVE TESTIMONY
===================================== */
const approveTestimony = async (req, res) => {
    try {
        const testimony = await testimony_model_1.default.findByIdAndUpdate(req.params.id, {
            status: "approved",
        }, {
            new: true,
        });
        if (!testimony) {
            res.status(404).json({
                success: false,
                message: "Testimony not found.",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Testimony approved successfully.",
            data: testimony,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to approve testimony.",
            error: error.message,
        });
    }
};
exports.approveTestimony = approveTestimony;
/* =====================================
   DECLINE TESTIMONY
===================================== */
const declineTestimony = async (req, res) => {
    try {
        const testimony = await testimony_model_1.default.findByIdAndUpdate(req.params.id, {
            status: "declined",
        }, {
            new: true,
        });
        if (!testimony) {
            res.status(404).json({
                success: false,
                message: "Testimony not found.",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Testimony declined successfully.",
            data: testimony,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to decline testimony.",
            error: error.message,
        });
    }
};
exports.declineTestimony = declineTestimony;
/* =====================================
   FEATURE / UNFEATURE
===================================== */
const featureTestimony = async (req, res) => {
    try {
        const testimony = await testimony_model_1.default.findById(req.params.id);
        if (!testimony) {
            res.status(404).json({
                success: false,
                message: "Testimony not found.",
            });
            return;
        }
        testimony.featured = !testimony.featured;
        await testimony.save();
        res.status(200).json({
            success: true,
            message: testimony.featured
                ? "Testimony featured successfully."
                : "Testimony removed from featured.",
            data: testimony,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update featured status.",
            error: error.message,
        });
    }
};
exports.featureTestimony = featureTestimony;
/* =====================================
   DELETE TESTIMONY
===================================== */
const deleteTestimony = async (req, res) => {
    try {
        const testimony = await testimony_model_1.default.findByIdAndDelete(req.params.id);
        if (!testimony) {
            res.status(404).json({
                success: false,
                message: "Testimony not found.",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Testimony deleted successfully.",
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete testimony.",
            error: error.message,
        });
    }
};
exports.deleteTestimony = deleteTestimony;
