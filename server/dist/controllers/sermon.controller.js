"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSermon = exports.updateSermon = exports.getSermon = exports.getSermons = exports.createSermon = void 0;
const Sermon_1 = __importDefault(require("../models/Sermon"));
const createNotification_1 = require("../utils/createNotification");
// ======================================================
// CREATE SERMON
// ======================================================
const createSermon = async (req, res) => {
    try {
        const { title, speaker, description, scripture, category, youtubeUrl, videoUrl, audioUrl, thumbnail, featured, sermonDate, } = req.body;
        // Basic validation
        if (!title ||
            !speaker ||
            !description ||
            !scripture ||
            !category ||
            !sermonDate) {
            return res.status(400).json({
                message: "Please provide all required sermon information.",
            });
        }
        const sermon = await Sermon_1.default.create({
            title,
            speaker,
            description,
            scripture,
            category,
            // Optional video/audio fields
            youtubeUrl: youtubeUrl || "",
            videoUrl: videoUrl || "",
            audioUrl: audioUrl || "",
            thumbnail: thumbnail || "",
            featured: Boolean(featured),
            sermonDate,
        });
        await (0, createNotification_1.createNotification)({
            title: "New Sermon",
            message: `"${sermon.title}" has been published.`,
            type: "Sermon",
            link: "/admin/sermons",
        });
        return res.status(201).json(sermon);
    }
    catch (error) {
        console.error("Create sermon error:", error);
        return res.status(500).json({
            message: "Unable to create sermon.",
        });
    }
};
exports.createSermon = createSermon;
// ======================================================
// GET ALL SERMONS
// ======================================================
const getSermons = async (req, res) => {
    try {
        const sermons = await Sermon_1.default.find().sort({
            sermonDate: -1,
        });
        return res.status(200).json(sermons);
    }
    catch (error) {
        console.error("Get sermons error:", error);
        return res.status(500).json({
            message: "Unable to fetch sermons.",
        });
    }
};
exports.getSermons = getSermons;
// ======================================================
// GET SINGLE SERMON
// ======================================================
const getSermon = async (req, res) => {
    try {
        const sermon = await Sermon_1.default.findById(req.params.id);
        if (!sermon) {
            return res.status(404).json({
                message: "Sermon not found.",
            });
        }
        return res.status(200).json(sermon);
    }
    catch (error) {
        console.error("Get sermon error:", error);
        return res.status(500).json({
            message: "Unable to fetch sermon.",
        });
    }
};
exports.getSermon = getSermon;
// ======================================================
// UPDATE SERMON
// ======================================================
const updateSermon = async (req, res) => {
    try {
        const { title, speaker, description, scripture, category, youtubeUrl, videoUrl, audioUrl, thumbnail, featured, sermonDate, } = req.body;
        const sermon = await Sermon_1.default.findByIdAndUpdate(req.params.id, {
            title,
            speaker,
            description,
            scripture,
            category,
            // Optional media
            youtubeUrl: youtubeUrl || "",
            videoUrl: videoUrl || "",
            audioUrl: audioUrl || "",
            thumbnail: thumbnail || "",
            featured: Boolean(featured),
            sermonDate,
        }, {
            new: true,
            runValidators: true,
        });
        if (!sermon) {
            return res.status(404).json({
                message: "Sermon not found.",
            });
        }
        return res.status(200).json(sermon);
    }
    catch (error) {
        console.error("Update sermon error:", error);
        return res.status(500).json({
            message: "Unable to update sermon.",
        });
    }
};
exports.updateSermon = updateSermon;
// ======================================================
// DELETE SERMON
// ======================================================
const deleteSermon = async (req, res) => {
    try {
        const sermon = await Sermon_1.default.findByIdAndDelete(req.params.id);
        if (!sermon) {
            return res.status(404).json({
                message: "Sermon not found.",
            });
        }
        return res.status(200).json({
            message: "Sermon deleted successfully.",
        });
    }
    catch (error) {
        console.error("Delete sermon error:", error);
        return res.status(500).json({
            message: "Unable to delete sermon.",
        });
    }
};
exports.deleteSermon = deleteSermon;
