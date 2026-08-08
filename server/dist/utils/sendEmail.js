"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const sendEmail = async ({ to, subject, html }) => {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
    // Email is optional for now.
    // This allows Render to start before the church email
    // credentials are available.
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
        console.warn("⚠️ Email credentials are not configured. Email was skipped.");
        return null;
    }
    const transporter = nodemailer_1.default.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: Number(SMTP_PORT) === 465,
        auth: {
            user: SMTP_USER,
            pass: SMTP_PASS,
        },
    });
    return transporter.sendMail({
        from: `"Rock of Salvation Worldwide Ministry" <${SMTP_USER}>`,
        to,
        subject,
        html,
    });
};
exports.sendEmail = sendEmail;
