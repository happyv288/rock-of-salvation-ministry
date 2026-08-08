"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSermon = exports.updateSermon = exports.getSermon = exports.getSermons = exports.createSermon = void 0;
const Sermon_1 = __importDefault(require("../models/Sermon"));
// Create Sermon
const createSermon = async (req, res) => {
    try {
        const sermon = await Sermon_1.default.create(req.body);
        res.status(201).json(sermon);
    }
    catch (error) {
        res.status(500).json({
            message: "Unable to create sermon.",
        });
    }
};
exports.createSermon = createSermon;
// Get All Sermons
const getSermons = async (req, res) => {
    try {
        const sermons = await Sermon_1.default.find().sort({
            sermonDate: -1,
        });
        res.json(sermons);
    }
    catch (error) {
        res.status(500).json({
            message: "Unable to fetch sermons.",
        });
    }
};
exports.getSermons = getSermons;
// Get One Sermon
const getSermon = async (req, res) => {
    try {
        const sermon = await Sermon_1.default.findById(req.params.id);
        if (!sermon) {
            return res.status(404).json({
                message: "Sermon not found.",
            });
        }
        res.json(sermon);
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
    }
};
exports.getSermon = getSermon;
// Update Sermon
const updateSermon = async (req, res) => {
    try {
        const sermon = await Sermon_1.default.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        if (!sermon) {
            return res.status(404).json({
                message: "Sermon not found.",
            });
        }
        res.json(sermon);
    }
    catch (error) {
        res.status(500).json({
            message: "Unable to update sermon.",
        });
    }
};
exports.updateSermon = updateSermon;
// Delete Sermon
const deleteSermon = async (req, res) => {
    try {
        const sermon = await Sermon_1.default.findByIdAndDelete(req.params.id);
        if (!sermon) {
            return res.status(404).json({
                message: "Sermon not found.",
            });
        }
        res.json({
            message: "Sermon deleted successfully.",
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Unable to delete sermon.",
        });
    }
};
exports.deleteSermon = deleteSermon;
