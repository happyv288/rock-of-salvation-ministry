import { Request, Response } from "express";
import Testimony from "../models/testimony.model";

/* =====================================
   CREATE TESTIMONY
===================================== */

export const createTestimony = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimony = await Testimony.create({
      ...req.body,
      status: "pending",
      featured: false,
    });

    res.status(201).json({
      success: true,
      message: "Testimony submitted successfully.",
      data: testimony,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to submit testimony.",
      error: error.message,
    });
  }
};

/* =====================================
   GET PUBLIC TESTIMONIES
===================================== */

export const getPublicTestimonies = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimonies = await Testimony.find({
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
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch testimonies.",
      error: error.message,
    });
  }
};

/* =====================================
   GET ALL TESTIMONIES (ADMIN)
===================================== */

export const getAdminTestimonies = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimonies = await Testimony.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: testimonies.length,
      data: testimonies,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch testimonies.",
      error: error.message,
    });
  }
};

/* =====================================
   GET SINGLE TESTIMONY
===================================== */

export const getTestimonyById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimony = await Testimony.findById(req.params.id);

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
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch testimony.",
      error: error.message,
    });
  }
};

/* =====================================
   UPDATE TESTIMONY
===================================== */

export const updateTestimony = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimony = await Testimony.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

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
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to update testimony.",
      error: error.message,
    });
  }
};
/* =====================================
   APPROVE TESTIMONY
===================================== */

export const approveTestimony = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimony = await Testimony.findByIdAndUpdate(
      req.params.id,
      {
        status: "approved",
      },
      {
        new: true,
      },
    );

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
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to approve testimony.",
      error: error.message,
    });
  }
};

/* =====================================
   DECLINE TESTIMONY
===================================== */

export const declineTestimony = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimony = await Testimony.findByIdAndUpdate(
      req.params.id,
      {
        status: "declined",
      },
      {
        new: true,
      },
    );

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
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to decline testimony.",
      error: error.message,
    });
  }
};

/* =====================================
   FEATURE / UNFEATURE
===================================== */

export const featureTestimony = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimony = await Testimony.findById(req.params.id);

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
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to update featured status.",
      error: error.message,
    });
  }
};

/* =====================================
   DELETE TESTIMONY
===================================== */

export const deleteTestimony = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const testimony = await Testimony.findByIdAndDelete(req.params.id);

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
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to delete testimony.",
      error: error.message,
    });
  }
};
