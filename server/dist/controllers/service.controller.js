"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteService = exports.updateNextService = exports.createService = exports.getNextService = void 0;
const service_model_1 = __importDefault(require("../models/service.model"));
// Get Next Service
const getNextService = async (req, res) => {
    try {
        const service = await service_model_1.default.findOne().sort({
            createdAt: -1,
        });
        if (!service) {
            return res.status(404).json({
                success: false,
                message: "No service found.",
            });
        }
        res.status(200).json({
            success: true,
            data: service,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch next service.",
        });
    }
};
exports.getNextService = getNextService;
// Create Service
const createService = async (req, res) => {
    try {
        const service = await service_model_1.default.create(req.body);
        res.status(201).json({
            success: true,
            message: "Service created successfully.",
            data: service,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to create service.",
        });
    }
};
exports.createService = createService;
// Update Service
const updateNextService = async (req, res) => {
    try {
        let service = await service_model_1.default.findOne();
        if (!service) {
            service = await service_model_1.default.create(req.body);
        }
        else {
            service.title = req.body.title;
            service.description = req.body.description;
            service.day = req.body.day;
            service.startTime = req.body.startTime;
            service.endTime = req.body.endTime;
            service.location = req.body.location;
            service.address = req.body.address;
            await service.save();
        }
        res.status(200).json({
            success: true,
            message: "Next service updated successfully.",
            data: service,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update service.",
        });
    }
};
exports.updateNextService = updateNextService;
// Delete Service
const deleteService = async (req, res) => {
    try {
        const service = await service_model_1.default.findByIdAndDelete(req.params.id);
        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service not found.",
            });
        }
        res.status(200).json({
            success: true,
            message: "Service deleted successfully.",
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete service.",
        });
    }
};
exports.deleteService = deleteService;
