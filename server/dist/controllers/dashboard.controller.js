"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = void 0;
const User_1 = __importDefault(require("../models/User"));
const Sermon_1 = __importDefault(require("../models/Sermon"));
const Event_1 = __importDefault(require("../models/Event"));
const Gallary_1 = __importDefault(require("../models/Gallary"));
const Ministry_1 = __importDefault(require("../models/Ministry"));
const Program_1 = __importDefault(require("../models/Program"));
const Prayer_1 = __importDefault(require("../models/Prayer"));
const Contact_1 = __importDefault(require("../models/Contact"));
const getDashboardStats = async (req, res) => {
    try {
        const [users, sermons, events, gallery, ministries, programs, prayers, contacts,] = await Promise.all([
            User_1.default.countDocuments(),
            Sermon_1.default.countDocuments(),
            Event_1.default.countDocuments(),
            Gallary_1.default.countDocuments(),
            Ministry_1.default.countDocuments(),
            Program_1.default.countDocuments(),
            Prayer_1.default.countDocuments(),
            Contact_1.default.countDocuments(),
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
            },
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to load dashboard statistics.",
        });
    }
};
exports.getDashboardStats = getDashboardStats;
