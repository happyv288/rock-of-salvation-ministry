"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.changePassword = exports.loginAdmin = exports.registerAdmin = void 0;
const crypto_1 = __importDefault(require("crypto"));
const sendEmail_1 = require("../utils/sendEmail");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = __importDefault(require("../models/User"));
const generateToken_1 = __importDefault(require("../utils/generateToken"));
const registerAdmin = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const exists = await User_1.default.findOne({ email });
        if (exists) {
            return res.status(400).json({
                message: "Admin already exists",
            });
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const user = await User_1.default.create({
            name,
            email,
            password: hashedPassword,
            role: "admin",
        });
        const { password: _, ...userData } = user.toObject();
        res.status(201).json({
            token: (0, generateToken_1.default)(user._id.toString()),
            user: userData,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
    }
};
exports.registerAdmin = registerAdmin;
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User_1.default.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: "Invalid Credentials",
            });
        }
        const match = await bcryptjs_1.default.compare(password, user.password);
        if (!match) {
            return res.status(401).json({
                message: "Invalid Credentials",
            });
        }
        const { password: _, ...userData } = user.toObject();
        res.json({
            token: (0, generateToken_1.default)(user._id.toString()),
            user: userData,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
    }
};
exports.loginAdmin = loginAdmin;
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User_1.default.findById(req.user?._id);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        const match = await bcryptjs_1.default.compare(currentPassword, user.password);
        if (!match) {
            return res.status(400).json({
                message: "Current password is incorrect",
            });
        }
        user.password = await bcryptjs_1.default.hash(newPassword, 10);
        await user.save();
        res.json({
            success: true,
            message: "Password changed successfully",
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
    }
};
exports.changePassword = changePassword;
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User_1.default.findOne({ email });
        if (!user) {
            return res.json({
                success: true,
                message: "If the email exists, a reset link has been sent.",
            });
        }
        const token = crypto_1.default.randomBytes(32).toString("hex");
        user.resetPasswordToken = token;
        user.resetPasswordExpires = new Date(Date.now() + 1000 * 60 * 30);
        await user.save();
        const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`;
        await (0, sendEmail_1.sendEmail)({
            to: user.email,
            subject: "Reset Password",
            html: `
        <h2>Password Reset</h2>
        <p>Click the link below to reset your password.</p>

        <a href="${resetLink}">
          Reset Password
        </a>

        <p>This link expires in 30 minutes.</p>
      `,
        });
        res.json({
            success: true,
            message: "Reset link sent.",
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
    }
};
exports.forgotPassword = forgotPassword;
const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;
        const user = await User_1.default.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: {
                $gt: new Date(),
            },
        });
        if (!user) {
            return res.status(400).json({
                message: "Reset link is invalid or expired",
            });
        }
        user.password = await bcryptjs_1.default.hash(password, 10);
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();
        res.json({
            success: true,
            message: "Password reset successfully.",
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
    }
};
exports.resetPassword = resetPassword;
