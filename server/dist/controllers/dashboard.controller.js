"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRecentActivities = exports.getDashboardAnalytics = exports.getDashboardStats = void 0;
const User_1 = __importDefault(require("../models/User"));
const Sermon_1 = __importDefault(require("../models/Sermon"));
const Event_1 = __importDefault(require("../models/Event"));
const Gallary_1 = __importDefault(require("../models/Gallary"));
const Ministry_1 = __importDefault(require("../models/Ministry"));
const Program_1 = __importDefault(require("../models/Program"));
const Prayer_1 = __importDefault(require("../models/Prayer"));
const Contact_1 = __importDefault(require("../models/Contact"));
const Donation_1 = __importDefault(require("../models/Donation"));
const getDashboardStats = async (req, res) => {
    try {
        const [users, sermons, events, gallery, ministries, programs, prayers, contacts, donations, donationAmount,] = await Promise.all([
            User_1.default.countDocuments(),
            Sermon_1.default.countDocuments(),
            Event_1.default.countDocuments(),
            Gallary_1.default.countDocuments(),
            Ministry_1.default.countDocuments(),
            Program_1.default.countDocuments(),
            Prayer_1.default.countDocuments(),
            Contact_1.default.countDocuments(),
            Donation_1.default.countDocuments(),
            Donation_1.default.aggregate([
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
                totalDonationAmount: donationAmount.length > 0 ? donationAmount[0].total : 0,
            },
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load dashboard statistics.",
        });
    }
};
exports.getDashboardStats = getDashboardStats;
const getDashboardAnalytics = async (req, res) => {
    try {
        const currentYear = new Date().getFullYear();
        // Monthly Donations
        const donations = await Donation_1.default.aggregate([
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
        const prayers = await Prayer_1.default.aggregate([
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
        const sermons = await Sermon_1.default.aggregate([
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
        const formatMonths = (data) => months.map((month, index) => {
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
                        value: await User_1.default.countDocuments(),
                    },
                    {
                        name: "Events",
                        value: await Event_1.default.countDocuments(),
                    },
                    {
                        name: "Prayer Requests",
                        value: await Prayer_1.default.countDocuments(),
                    },
                    {
                        name: "Contacts",
                        value: await Contact_1.default.countDocuments(),
                    },
                ],
            },
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load analytics.",
        });
    }
};
exports.getDashboardAnalytics = getDashboardAnalytics;
const getRecentActivities = async (req, res) => {
    try {
        const [latestSermons, latestEvents, latestGallery, latestPrayers, latestContacts, latestDonations,] = await Promise.all([
            Sermon_1.default.find().sort({ createdAt: -1 }).limit(5).select("title createdAt"),
            Event_1.default.find().sort({ createdAt: -1 }).limit(5).select("title createdAt"),
            Gallary_1.default.find().sort({ createdAt: -1 }).limit(5).select("title createdAt"),
            Prayer_1.default.find()
                .sort({ createdAt: -1 })
                .limit(5)
                .select("request createdAt"),
            Contact_1.default.find().sort({ createdAt: -1 }).limit(5).select("name createdAt"),
            Donation_1.default.find()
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load recent activities.",
        });
    }
};
exports.getRecentActivities = getRecentActivities;
