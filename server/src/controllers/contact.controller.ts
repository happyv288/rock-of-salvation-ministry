import { Request, Response } from "express";
import Contact from "../models/Contact";
import asyncHandler from "../utils/asyncHandler";
import { createNotification } from "../utils/createNotification";

// Send Contact Message
export const createContact = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400);
      throw new Error("Name, email, subject and message are required.");
    }

    const contact = await Contact.create({
      name,
      email,
      phone: phone || "",
      subject,
      message,
      status: "Unread",
    });
    await createNotification({
      title: "New Contact Message",
      message: `${contact.name} sent a contact message.`,
      type: "Contact",
      link: "/admin/contacts",
    });
    res.status(201).json({
      success: true,
      message: "Contact message submitted successfully.",
      data: contact,
    });
  },
);

// Get All Messages
export const getContacts = asyncHandler(
  async (_req: Request, res: Response) => {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.json(contacts);
  },
);

// Get Single Message
export const getContact = asyncHandler(async (req: Request, res: Response) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Message not found");
  }

  res.json(contact);
});

// Mark As Read
export const markAsRead = asyncHandler(async (req: Request, res: Response) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Message not found");
  }

  contact.status = "Pending";

  await contact.save();

  res.json(contact);
});

export const updateContactStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update status",
    });
  }
};

// Delete Message
export const deleteContact = asyncHandler(
  async (req: Request, res: Response) => {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      res.status(404);
      throw new Error("Message not found");
    }

    res.json({
      message: "Contact message deleted successfully.",
    });
  },
);
