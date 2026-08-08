"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNotification = void 0;
const Notification_1 = __importDefault(require("../models/Notification"));
const createNotification = async ({ title, message, type, link, }) => {
    try {
        await Notification_1.default.create({
            title,
            message,
            type,
            link,
            read: false,
        });
    }
    catch (error) {
        console.error("Notification Error:", error);
    }
};
exports.createNotification = createNotification;
