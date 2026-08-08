"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSettings = exports.getSettings = void 0;
const Settings_1 = __importDefault(require("../models/Settings"));
// Get website settings
const getSettings = async (req, res) => {
    try {
        let settings = await Settings_1.default.findOne();
        // Create default settings if none exist
        if (!settings) {
            settings = await Settings_1.default.create({
                churchName: "Rock of Salvation Worldwide Ministry",
            });
        }
        res.status(200).json(settings);
    }
    catch (error) {
        console.error("Get settings error:", error);
        res.status(500).json({
            message: "Failed to load settings",
        });
    }
};
exports.getSettings = getSettings;
// Update website settings
const updateSettings = async (req, res) => {
    try {
        let settings = await Settings_1.default.findOne();
        // Create if it doesn't exist
        if (!settings) {
            settings = await Settings_1.default.create(req.body);
        }
        else {
            Object.assign(settings, req.body);
            await settings.save();
        }
        res.status(200).json(settings);
    }
    catch (error) {
        console.error("Update settings error:", error);
        res.status(500).json({
            message: "Failed to update settings",
        });
    }
};
exports.updateSettings = updateSettings;
