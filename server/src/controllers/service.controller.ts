import { Request, Response } from "express";
import Service from "../models/service.model";

// Get Next Service
export const getNextService = async (req: Request, res: Response) => {
  try {
    const service = await Service.findOne().sort({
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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch next service.",
    });
  }
};

// Create Service
export const createService = async (req: Request, res: Response) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json({
      success: true,
      message: "Service created successfully.",
      data: service,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to create service.",
    });
  }
};

// Update Service
export const updateNextService = async (req: Request, res: Response) => {
  try {
    let service = await Service.findOne();

    if (!service) {
      service = await Service.create(req.body);
    } else {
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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update service.",
    });
  }
};
// Delete Service
export const deleteService = async (req: Request, res: Response) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete service.",
    });
  }
};
