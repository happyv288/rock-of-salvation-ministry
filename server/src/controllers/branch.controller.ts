import { Request, Response } from "express";
import Branch from "../models/Branch";

// Get all active branches
export const getBranches = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const branches = await Branch.find({ isActive: true }).sort({
      isMainBranch: -1,
      createdAt: 1,
    });

    res.status(200).json(branches);
  } catch (error) {
    console.error("Failed to fetch branches:", error);

    res.status(500).json({
      message: "Failed to fetch branches",
    });
  }
};

// Get single branch
export const getBranch = async (req: Request, res: Response): Promise<void> => {
  try {
    const branch = await Branch.findById(req.params.id);

    if (!branch) {
      res.status(404).json({
        message: "Branch not found",
      });
      return;
    }

    res.status(200).json(branch);
  } catch (error) {
    console.error("Failed to fetch branch:", error);

    res.status(500).json({
      message: "Failed to fetch branch",
    });
  }
};

// Create branch
export const createBranch = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const branch = await Branch.create(req.body);

    res.status(201).json(branch);
  } catch (error) {
    console.error("Failed to create branch:", error);

    res.status(500).json({
      message: "Failed to create branch",
    });
  }
};

// Update branch
export const updateBranch = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!branch) {
      res.status(404).json({
        message: "Branch not found",
      });
      return;
    }

    res.status(200).json(branch);
  } catch (error) {
    console.error("Failed to update branch:", error);

    res.status(500).json({
      message: "Failed to update branch",
    });
  }
};

// Delete branch
export const deleteBranch = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);

    if (!branch) {
      res.status(404).json({
        message: "Branch not found",
      });
      return;
    }

    res.status(200).json({
      message: "Branch deleted successfully",
    });
  } catch (error) {
    console.error("Failed to delete branch:", error);

    res.status(500).json({
      message: "Failed to delete branch",
    });
  }
};
