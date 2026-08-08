import { Request, Response } from "express";
import Ministry from "../models/Ministry";
import asyncHandler from "../utils/asyncHandler";

// Helper to generate slug
const generateSlug = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
};

// =======================
// Create Ministry
// =======================
export const createMinistry = asyncHandler(
  async (req: Request, res: Response) => {
    const ministry = await Ministry.create({
      ...req.body,
      slug: generateSlug(req.body.name),
    });

    res.status(201).json({
      success: true,
      message: "Ministry created successfully.",
      data: ministry,
    });
  }
);

// =======================
// Get All Ministries
// =======================
export const getMinistries = asyncHandler(
  async (_req: Request, res: Response) => {
    const ministries = await Ministry.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: ministries,
    });
  }
);

// =======================
// Get Ministry by ID
// =======================
export const getMinistry = asyncHandler(
  async (req: Request, res: Response) => {
    const ministry = await Ministry.findById(req.params.id);

    if (!ministry) {
      res.status(404);
      throw new Error("Ministry not found");
    }

    res.status(200).json({
      success: true,
      data: ministry,
    });
  }
);

// =======================
// Get Ministry by Slug
// =======================
export const getMinistryBySlug = asyncHandler(
  async (req: Request, res: Response) => {
    const ministry = await Ministry.findOne({
      slug: req.params.slug,
    });

    if (!ministry) {
      res.status(404);
      throw new Error("Ministry not found");
    }

    res.status(200).json({
      success: true,
      data: ministry,
    });
  }
);

// =======================
// Update Ministry
// =======================
export const updateMinistry = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.body.name) {
      req.body.slug = generateSlug(req.body.name);
    }

    const ministry = await Ministry.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!ministry) {
      res.status(404);
      throw new Error("Ministry not found");
    }

    res.status(200).json({
      success: true,
      message: "Ministry updated successfully.",
      data: ministry,
    });
  }
);

// =======================
// Delete Ministry
// =======================
export const deleteMinistry = asyncHandler(
  async (req: Request, res: Response) => {
    const ministry = await Ministry.findByIdAndDelete(req.params.id);

    if (!ministry) {
      res.status(404);
      throw new Error("Ministry not found");
    }

    res.status(200).json({
      success: true,
      message: "Ministry deleted successfully.",
    });
  }
);