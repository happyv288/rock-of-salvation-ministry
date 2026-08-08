import { Request, Response } from "express";
import Giving from "../models/Giving";
import asyncHandler from "../utils/asyncHandler";
import { createNotification } from "../utils/createNotification";

// Create
export const createGiving = asyncHandler(
  async (req: Request, res: Response) => {
    const giving = await Giving.create(req.body);

    await createNotification({
      title: "Giving Information Added",
      message: "New giving information has been added.",
      type: "Donation",
      link: "/admin/giving",
    });

    res.status(201).json(giving);
  },
);

// Get All
export const getGivingMethods = asyncHandler(
  async (_req: Request, res: Response) => {
    const methods = await Giving.find().sort({ createdAt: -1 });

    res.json(methods);
  },
);

// Get One
export const getGivingMethod = asyncHandler(
  async (req: Request, res: Response) => {
    const method = await Giving.findById(req.params.id);

    if (!method) {
      res.status(404);
      throw new Error("Giving method not found");
    }

    res.json(method);
  },
);

// Update
export const updateGiving = asyncHandler(
  async (req: Request, res: Response) => {
    const method = await Giving.findById(req.params.id);

    if (!method) {
      res.status(404);
      throw new Error("Giving method not found");
    }

    Object.assign(method, req.body);

    await method.save();

    res.json(method);
  },
);

// Delete
export const deleteGiving = asyncHandler(
  async (req: Request, res: Response) => {
    const method = await Giving.findByIdAndDelete(req.params.id);

    if (!method) {
      res.status(404);
      throw new Error("Giving method not found");
    }

    res.json({
      message: "Giving method deleted successfully.",
    });
  },
);
