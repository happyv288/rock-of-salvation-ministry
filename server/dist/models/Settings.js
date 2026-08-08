"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const settingsSchema = new mongoose_1.Schema({
    // Church Information
    churchName: {
        type: String,
        default: "",
    },
    shortName: {
        type: String,
        default: "",
    },
    motto: {
        type: String,
        default: "",
    },
    about: {
        type: String,
        default: "",
    },
    logo: {
        type: String,
        default: "",
    },
    favicon: {
        type: String,
        default: "",
    },
    heroImage: {
        type: String,
        default: "",
    },
    welcomeMessage: {
        type: String,
        default: "",
    },
    vision: {
        type: String,
        default: "",
    },
    // Next Service
    nextServiceTitle: {
        type: String,
        default: "",
    },
    nextServiceTheme: {
        type: String,
        default: "",
    },
    nextServicePreacher: {
        type: String,
        default: "",
    },
    nextServiceVenue: {
        type: String,
        default: "",
    },
    nextServiceDate: {
        type: String,
        default: "",
    },
    nextServiceTime: {
        type: String,
        default: "",
    },
    nextServiceCountdown: {
        type: String,
        default: "",
    },
    mission: {
        type: String,
        default: "",
    },
    // Contact
    phone: {
        type: String,
        default: "",
    },
    whatsapp: {
        type: String,
        default: "",
    },
    email: {
        type: String,
        default: "",
    },
    address: {
        type: String,
        default: "",
    },
    mapLink: {
        type: String,
        default: "",
    },
    // Pastor
    pastorName: {
        type: String,
        default: "",
    },
    pastorTitle: {
        type: String,
        default: "",
    },
    pastorBio: {
        type: String,
        default: "",
    },
    // Service Schedule
    sundayService: {
        type: String,
        default: "",
    },
    midweekService: {
        type: String,
        default: "",
    },
    prayerMeeting: {
        type: String,
        default: "",
    },
    bibleStudy: {
        type: String,
        default: "",
    },
    // Statistics
    yearsOfMinistry: {
        type: Number,
        default: 0,
    },
    weeklyServices: {
        type: Number,
        default: 0,
    },
    totalMinistries: {
        type: Number,
        default: 0,
    },
    livesImpacted: {
        type: Number,
        default: 0,
    },
    // Social Media
    facebook: {
        type: String,
        default: "",
    },
    instagram: {
        type: String,
        default: "",
    },
    youtube: {
        type: String,
        default: "",
    },
    tiktok: {
        type: String,
        default: "",
    },
    twitter: {
        type: String,
        default: "",
    },
    // Giving
    givingEmail: {
        type: String,
        default: "",
    },
    givingPhone: {
        type: String,
        default: "",
    },
    // Livestream
    livestreamYoutube: {
        type: String,
        default: "",
    },
    livestreamFacebook: {
        type: String,
        default: "",
    },
    livestreamZoom: {
        type: String,
        default: "",
    },
    // SEO
    seoTitle: {
        type: String,
        default: "",
    },
    seoDescription: {
        type: String,
        default: "",
    },
    seoKeywords: {
        type: String,
        default: "",
    },
    // Footer
    footerText: {
        type: String,
        default: "",
    },
}, {
    timestamps: true,
});
exports.default = mongoose_1.default.model("Settings", settingsSchema);
