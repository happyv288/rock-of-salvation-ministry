import { Request, Response } from "express";
import Event from "../models/Event";
import asyncHandler from "../utils/asyncHandler";
import { createNotification } from "../utils/createNotification";

// Create Event
export const createEvent = asyncHandler(async (req: Request, res: Response) => {
  const event = await Event.create(req.body);
  await createNotification({
  title: "New Event Created",
  message: event.title,
  type: "Event",
  link: "/admin/events",
});

  res.status(201).json(event);
});

// Get All Events
export const getEvents = asyncHandler(async (req: Request, res: Response) => {
  const events = await Event.find().sort({ eventDate: 1 });

  res.json(events);
});

// Get Single Event
export const getEvent = asyncHandler(async (req: Request, res: Response) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }

  res.json(event);
});

// Update Event
export const updateEvent = asyncHandler(async (req: Request, res: Response) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }

  res.json(event);
});

// Delete Event
export const deleteEvent = asyncHandler(async (req: Request, res: Response) => {
  const event = await Event.findByIdAndDelete(req.params.id);

  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }

  res.json({
    message: "Event deleted successfully",
  });
});
export const getNextService = async (req: Request, res: Response) => {
  try {
    const now = new Date();

    const service = await Event.findOne({
      eventDate: { $gte: now },
    }).sort({ eventDate: 1 });

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch next service.",
    });
  }
};