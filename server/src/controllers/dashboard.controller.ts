import { Request, Response } from "express";

import User from "../models/User";
import Sermon from "../models/Sermon";
import Event from "../models/Event";
import Gallery from "../models/Gallary";
import Ministry from "../models/Ministry";
import Program from "../models/Program";
import Prayer from "../models/Prayer";
import Contact from "../models/Contact";
import Donation from "../models/Donation";

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const [
      users,
      sermons,
      events,
      gallery,
      ministries,
      programs,
      prayers,
      contacts,
      donations,
      donationAmount,
    ] = await Promise.all([
      User.countDocuments(),
      Sermon.countDocuments(),
      Event.countDocuments(),
      Gallery.countDocuments(),
      Ministry.countDocuments(),
      Program.countDocuments(),
      Prayer.countDocuments(),
      Contact.countDocuments(),
      Donation.countDocuments(),

      Donation.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" },
          },
        },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: {
        users,
        sermons,
        events,
        gallery,
        ministries,
        programs,
        prayers,
        contacts,
        donations,
        totalDonationAmount:
          donationAmount.length > 0 ? donationAmount[0].total : 0,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load dashboard statistics.",
    });
  }
};

export const getDashboardAnalytics = async (req: Request, res: Response) => {
  try {
    const currentYear = new Date().getFullYear();

    // Monthly Donations
    const donations = await Donation.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`),
          },
        },
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          value: { $sum: "$amount" },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // Monthly Prayer Requests
    const prayers = await Prayer.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          value: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // Monthly Sermons
    const sermons = await Sermon.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          value: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const formatMonths = (data: any[]) =>
      months.map((month, index) => {
        const item = data.find((d) => d._id === index + 1);

        return {
          month,
          value: item?.value || 0,
        };
      });

    res.status(200).json({
      success: true,
      data: {
        visitors: formatMonths(donations),

        prayers: formatMonths(prayers),

        sermons: formatMonths(sermons),

        attendance: [
          {
            name: "Members",
            value: await User.countDocuments(),
          },
          {
            name: "Events",
            value: await Event.countDocuments(),
          },
          {
            name: "Prayer Requests",
            value: await Prayer.countDocuments(),
          },
          {
            name: "Contacts",
            value: await Contact.countDocuments(),
          },
        ],
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load analytics.",
    });
  }
};
export const getRecentActivities = async (req: Request, res: Response) => {
  try {
    const [
      latestSermons,
      latestEvents,
      latestGallery,
      latestPrayers,
      latestContacts,
      latestDonations,
    ] = await Promise.all([
      Sermon.find().sort({ createdAt: -1 }).limit(5).select("title createdAt"),

      Event.find().sort({ createdAt: -1 }).limit(5).select("title createdAt"),

      Gallery.find().sort({ createdAt: -1 }).limit(5).select("title createdAt"),

      Prayer.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("request createdAt"),

      Contact.find().sort({ createdAt: -1 }).limit(5).select("name createdAt"),

      Donation.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("donor amount createdAt"),
    ]);

    const activities = [
      ...latestSermons.map((item) => ({
        type: "sermon",
        title: "New sermon published",
        description: item.title,
        time: item.createdAt,
      })),

      ...latestEvents.map((item) => ({
        type: "event",
        title: "New event created",
        description: item.title,
        time: item.createdAt,
      })),

      ...latestGallery.map((item) => ({
        type: "gallery",
        title: "Gallery updated",
        description: item.title || "New gallery item",
        time: item.createdAt,
      })),

      ...latestPrayers.map((item) => ({
        type: "prayer",
        title: "Prayer request received",
        description: item.request,
        time: item.createdAt,
      })),

      ...latestContacts.map((item) => ({
        type: "contact",
        title: "Contact message received",
        description: item.name,
        time: item.createdAt,
      })),

      ...latestDonations.map((item) => ({
        type: "donation",
        title: "Donation received",
        description: `${item.donor} donated ₦${item.amount.toLocaleString()}`,
        time: item.createdAt,
      })),
    ]
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
      .slice(0, 10);

    res.status(200).json({
      success: true,
      data: activities,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load recent activities.",
    });
  }
};
