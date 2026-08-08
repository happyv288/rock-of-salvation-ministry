"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyFlutterwave = exports.initializeFlutterwave = exports.verifyPaystack = exports.initializePaystack = exports.getDonationStats = exports.deleteDonation = exports.updateDonationStatus = exports.updateDonation = exports.createDonation = exports.getDonation = exports.getRecentDonations = exports.sendDonationReceipt = exports.getDonations = void 0;
const Donation_1 = __importDefault(require("../models/Donation"));
const axios_1 = __importDefault(require("axios"));
const uuid_1 = require("uuid");
const createNotification_1 = require("../utils/createNotification");
const sendEmail_1 = require("../utils/sendEmail");
const receiptTemplate_1 = require("../utils/receiptTemplate");
// Get all donations
const getDonations = async (req, res) => {
    try {
        const donations = await Donation_1.default.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: donations,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch donations.",
        });
    }
};
exports.getDonations = getDonations;
// Send Donation Reciept
const sendDonationReceipt = async (req, res) => {
    console.log("📧 sendDonationReceipt endpoint hit");
    try {
        const donation = await Donation_1.default.findById(req.params.id);
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found.",
            });
        }
        const { subject, message, sendCopy } = req.body;
        await (0, sendEmail_1.sendEmail)({
            to: donation.email,
            subject,
            html: (0, receiptTemplate_1.donationReceiptTemplate)(donation, message),
        });
        if (sendCopy && process.env.CHURCH_EMAIL) {
            await (0, sendEmail_1.sendEmail)({
                to: process.env.CHURCH_EMAIL,
                subject,
                html: (0, receiptTemplate_1.donationReceiptTemplate)(donation, message),
            });
        }
        res.json({
            success: true,
            message: "Receipt sent successfully.",
        });
    }
    catch (error) {
        console.log("========== SEND RECEIPT ERROR ==========");
        console.log("Message:", error.message);
        console.log("Stack:", error.stack);
        console.log(error);
        console.log("========================================");
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.sendDonationReceipt = sendDonationReceipt;
// Get recent donations (Dashboard)
const getRecentDonations = async (req, res) => {
    try {
        const donations = await Donation_1.default.find().sort({ createdAt: -1 }).limit(5);
        res.status(200).json({
            success: true,
            data: donations,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch recent donations.",
        });
    }
};
exports.getRecentDonations = getRecentDonations;
// Get one donation
const getDonation = async (req, res) => {
    try {
        const donation = await Donation_1.default.findById(req.params.id);
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found.",
            });
        }
        res.status(200).json({
            success: true,
            data: donation,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch donation.",
        });
    }
};
exports.getDonation = getDonation;
// Create donation
const createDonation = async (req, res) => {
    try {
        const donation = await Donation_1.default.create({
            ...req.body,
            reference: (0, uuid_1.v4)(),
        });
        await (0, createNotification_1.createNotification)({
            title: "Donation Received",
            message: `${donation.donor} donated ₦${donation.amount}.`,
            type: "Donation",
            link: "/admin/giving",
        });
        res.status(201).json({
            success: true,
            message: "Donation created successfully.",
            data: donation,
        });
    }
    catch (error) {
        console.log(error);
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.createDonation = createDonation;
// Update donation
const updateDonation = async (req, res) => {
    try {
        const donation = await Donation_1.default.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found.",
            });
        }
        res.status(200).json({
            success: true,
            message: "Donation updated successfully.",
            data: donation,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to update donation.",
        });
    }
};
exports.updateDonation = updateDonation;
// Update donation status only
const updateDonationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!["Pending", "Completed", "Failed"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status.",
            });
        }
        const donation = await Donation_1.default.findById(req.params.id);
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found.",
            });
        }
        donation.status = status;
        await donation.save();
        if (status === "Completed") {
            await (0, createNotification_1.createNotification)({
                title: "Donation Verified",
                message: `${donation.donor} donation has been marked as completed.`,
                type: "Donation",
                link: "/admin/giving",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Donation status updated successfully.",
            data: donation,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.updateDonationStatus = updateDonationStatus;
// Delete donation
const deleteDonation = async (req, res) => {
    try {
        const donation = await Donation_1.default.findByIdAndDelete(req.params.id);
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found.",
            });
        }
        return res.status(200).json({
            success: true,
            message: "Donation deleted successfully.",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.deleteDonation = deleteDonation;
// Dashboard statistics
const getDonationStats = async (req, res) => {
    try {
        const totalDonations = await Donation_1.default.countDocuments();
        const completed = await Donation_1.default.countDocuments({
            status: "Completed",
        });
        const pending = await Donation_1.default.countDocuments({
            status: "Pending",
        });
        const failed = await Donation_1.default.countDocuments({
            status: "Failed",
        });
        // Total completed amount
        const totalAmountResult = await Donation_1.default.aggregate([
            {
                $match: {
                    status: "Completed",
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount",
                    },
                },
            },
        ]);
        // Today's completed donations
        const today = new Date();
        const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const endOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
        const todayAmountResult = await Donation_1.default.aggregate([
            {
                $match: {
                    status: "Completed",
                    createdAt: {
                        $gte: startOfToday,
                        $lt: endOfToday,
                    },
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount",
                    },
                },
            },
        ]);
        // This month's completed donations
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
        const monthAmountResult = await Donation_1.default.aggregate([
            {
                $match: {
                    status: "Completed",
                    createdAt: {
                        $gte: startOfMonth,
                        $lt: endOfMonth,
                    },
                },
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount",
                    },
                },
            },
        ]);
        res.status(200).json({
            success: true,
            data: {
                totalDonations,
                completed,
                pending,
                failed,
                totalAmount: totalAmountResult.length > 0 ? totalAmountResult[0].total : 0,
                todayAmount: todayAmountResult.length > 0 ? todayAmountResult[0].total : 0,
                monthAmount: monthAmountResult.length > 0 ? monthAmountResult[0].total : 0,
            },
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch donation statistics.",
        });
    }
};
exports.getDonationStats = getDonationStats;
// Initialize Paystack payment
const initializePaystack = async (req, res) => {
    try {
        const { donor, email, phone, amount, category, anonymous } = req.body;
        const reference = (0, uuid_1.v4)();
        // Initialize Paystack FIRST
        const paystackResponse = await axios_1.default.post("https://api.paystack.co/transaction/initialize", {
            email,
            amount: Number(amount) * 100,
            reference,
            callback_url: `${process.env.FRONTEND_URL}/giving-success`,
            metadata: {
                donor,
                category,
                phone,
                anonymous,
            },
        }, {
            headers: {
                Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                "Content-Type": "application/json",
            },
        });
        // Save ONLY after Paystack initializes successfully
        await Donation_1.default.create({
            donor: anonymous ? "Anonymous" : donor,
            email,
            phone,
            amount,
            category,
            anonymous,
            method: "Paystack",
            status: "Pending",
            reference,
        });
        res.status(200).json({
            success: true,
            paymentUrl: paystackResponse.data.data.authorization_url,
            reference,
        });
    }
    catch (error) {
        console.error(error.response?.data || error);
        res.status(500).json({
            success: false,
            message: "Failed to initialize Paystack payment.",
        });
    }
};
exports.initializePaystack = initializePaystack;
// Verify Paystack payment
const verifyPaystack = async (req, res) => {
    try {
        const { reference } = req.params;
        const response = await axios_1.default.get(`https://api.paystack.co/transaction/verify/${reference}`, {
            headers: {
                Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            },
        });
        const payment = response.data.data;
        const donation = await Donation_1.default.findOne({
            reference,
        });
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found.",
            });
        }
        donation.transactionId = payment.id.toString();
        if (payment.status === "success") {
            donation.status = "Completed";
        }
        else {
            donation.status = "Failed";
        }
        await donation.save();
        if (payment.status === "success") {
            await (0, createNotification_1.createNotification)({
                title: "Donation Received",
                message: `${donation.donor} donated ₦${donation.amount}.`,
                type: "Donation",
                link: "/admin/giving",
            });
        }
        res.status(200).json({
            success: true,
            data: donation,
        });
    }
    catch (error) {
        console.error(error.response?.data || error);
        res.status(500).json({
            success: false,
            message: "Payment verification failed.",
        });
    }
};
exports.verifyPaystack = verifyPaystack;
// Initialize Flutterwave payment
const initializeFlutterwave = async (req, res) => {
    try {
        const { donor, email, phone, amount, category, anonymous } = req.body;
        const reference = (0, uuid_1.v4)();
        const response = await axios_1.default.post("https://api.flutterwave.com/v3/payments", {
            tx_ref: reference,
            amount: Number(amount),
            currency: "NGN",
            redirect_url: `${process.env.FRONTEND_URL}/giving-success`,
            customer: {
                email,
                phonenumber: phone,
                name: anonymous ? "Anonymous" : donor,
            },
            customizations: {
                title: "Rock of Salvation Worldwide Ministry",
                description: category,
                logo: `${process.env.FRONTEND_URL}/logo.png`,
            },
            meta: {
                donor,
                category,
                anonymous,
            },
        }, {
            headers: {
                Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
                "Content-Type": "application/json",
            },
        });
        await Donation_1.default.create({
            donor: anonymous ? "Anonymous" : donor,
            email,
            phone,
            amount,
            category,
            anonymous,
            method: "Flutterwave",
            status: "Pending",
            reference,
        });
        res.status(200).json({
            success: true,
            paymentUrl: response.data.data.link,
            reference,
        });
    }
    catch (error) {
        console.error(error.response?.data || error);
        res.status(500).json({
            success: false,
            message: "Failed to initialize Flutterwave payment.",
        });
    }
};
exports.initializeFlutterwave = initializeFlutterwave;
// Verify Flutterwave payment
const verifyFlutterwave = async (req, res) => {
    try {
        const { transactionId } = req.params;
        const response = await axios_1.default.get(`https://api.flutterwave.com/v3/transactions/${transactionId}/verify`, {
            headers: {
                Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
            },
        });
        const payment = response.data.data;
        const donation = await Donation_1.default.findOne({
            reference: payment.tx_ref,
        });
        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found.",
            });
        }
        donation.transactionId = payment.id.toString();
        if (payment.status === "successful") {
            donation.status = "Completed";
            await (0, createNotification_1.createNotification)({
                title: "Donation Received",
                message: `${donation.donor} donated ₦${donation.amount}.`,
                type: "Donation",
                link: "/admin/giving",
            });
        }
        else {
            donation.status = "Failed";
        }
        await donation.save();
        res.status(200).json({
            success: true,
            data: donation,
        });
    }
    catch (error) {
        console.error(error.response?.data || error);
        res.status(500).json({
            success: false,
            message: "Flutterwave verification failed.",
        });
    }
};
exports.verifyFlutterwave = verifyFlutterwave;
