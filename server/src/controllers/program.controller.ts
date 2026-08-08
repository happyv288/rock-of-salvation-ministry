import { Request, Response } from "express";
import Program from "../models/Program";
import asyncHandler from "../utils/asyncHandler";

// Create Program
export const createProgram = asyncHandler(
  async (req: Request, res: Response) => {
    const program = await Program.create(req.body);

    res.status(201).json(program);
  },
);

// Get All Programs
export const getPrograms = asyncHandler(
  async (_req: Request, res: Response) => {
    const programs = await Program.find().sort({ createdAt: -1 });

    res.json(programs);
  },
);

// Get Single Program
export const getProgram = asyncHandler(async (req: Request, res: Response) => {
  const program = await Program.findById(req.params.id);

  if (!program) {
    res.status(404);
    throw new Error("Program not found");
  }

  res.json(program);
});

// Update Program
export const updateProgram = asyncHandler(
  async (req: Request, res: Response) => {
    const program = await Program.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!program) {
      res.status(404);
      throw new Error("Program not found");
    }

    res.json(program);
  },
);

// Delete Program
export const deleteProgram = asyncHandler(
  async (req: Request, res: Response) => {
    const program = await Program.findByIdAndDelete(req.params.id);

    if (!program) {
      res.status(404);
      throw new Error("Program not found");
    }

    res.json({
      message: "Program deleted successfully.",
    });
  },
);
