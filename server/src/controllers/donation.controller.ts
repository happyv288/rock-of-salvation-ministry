import { Request, Response } from "express";
import Donation from "../models/Donation";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { createNotification } from "../utils/createNotification";
import { sendEmail } from "../utils/sendEmail";
import { donationReceiptTemplate } from "../utils/receiptTemplate";

// Get all donations
export const getDonations = async (req: Request, res: Response) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: donations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch donations.",
    });
  }
};
// Send Donation Reciept
export const sendDonationReceipt = async (req: Request, res: Response) => {
  console.log("📧 sendDonationReceipt endpoint hit");
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    const { subject, message, sendCopy } = req.body;

    await sendEmail({
      to: donation.email,
      subject,
      html: donationReceiptTemplate(donation, message),
    });

    if (sendCopy && process.env.CHURCH_EMAIL) {
      await sendEmail({
        to: process.env.CHURCH_EMAIL,
        subject,
        html: donationReceiptTemplate(donation, message),
      });
    }

    res.json({
      success: true,
      message: "Receipt sent successfully.",
    });
  } catch (error: any) {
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
// Get recent donations (Dashboard)
export const getRecentDonations = async (req: Request, res: Response) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 }).limit(5);

    res.status(200).json({
      success: true,
      data: donations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch recent donations.",
    });
  }
};

// Get one donation
export const getDonation = async (req: Request, res: Response) => {
  try {
    const donation = await Donation.findById(req.params.id);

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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch donation.",
    });
  }
};

// Create donation
export const createDonation = async (req: Request, res: Response) => {
  try {
    const donation = await Donation.create({
      ...req.body,
      reference: uuidv4(),
    });

    await createNotification({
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
  } catch (error: any) {
    console.log(error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update donation
export const updateDonation = async (req: Request, res: Response) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, req.body, {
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
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update donation.",
    });
  }
};

// Update donation status only
export const updateDonationStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Completed", "Failed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status.",
      });
    }

    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    donation.status = status;

    await donation.save();

    if (status === "Completed") {
      await createNotification({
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
  } catch (error: any) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Delete donation
export const deleteDonation = async (req: Request, res: Response) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);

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
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Dashboard statistics
export const getDonationStats = async (req: Request, res: Response) => {
  try {
    const totalDonations = await Donation.countDocuments();

    const completed = await Donation.countDocuments({
      status: "Completed",
    });

    const pending = await Donation.countDocuments({
      status: "Pending",
    });

    const failed = await Donation.countDocuments({
      status: "Failed",
    });

    // Total completed amount
    const totalAmountResult = await Donation.aggregate([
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

    const startOfToday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    const endOfToday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1,
    );

    const todayAmountResult = await Donation.aggregate([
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

    const monthAmountResult = await Donation.aggregate([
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
        totalAmount:
          totalAmountResult.length > 0 ? totalAmountResult[0].total : 0,

        todayAmount:
          todayAmountResult.length > 0 ? todayAmountResult[0].total : 0,

        monthAmount:
          monthAmountResult.length > 0 ? monthAmountResult[0].total : 0,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch donation statistics.",
    });
  }
};
// Initialize Paystack payment
export const initializePaystack = async (req: Request, res: Response) => {
  try {
    const { donor, email, phone, amount, category, anonymous } = req.body;

    const reference = uuidv4();

    // Initialize Paystack FIRST
    const paystackResponse = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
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
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    // Save ONLY after Paystack initializes successfully
    await Donation.create({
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
  } catch (error: any) {
    console.error(error.response?.data || error);

    res.status(500).json({
      success: false,
      message: "Failed to initialize Paystack payment.",
    });
  }
};

// Verify Paystack payment
export const verifyPaystack = async (req: Request, res: Response) => {
  try {
    const { reference } = req.params;

    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      },
    );

    const payment = response.data.data;

    const donation = await Donation.findOne({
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
    } else {
      donation.status = "Failed";
    }

    await donation.save();

    if (payment.status === "success") {
      await createNotification({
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
  } catch (error: any) {
    console.error(error.response?.data || error);

    res.status(500).json({
      success: false,
      message: "Payment verification failed.",
    });
  }
};

// Initialize Flutterwave payment
export const initializeFlutterwave = async (req: Request, res: Response) => {
  try {
    const { donor, email, phone, amount, category, anonymous } = req.body;

    const reference = uuidv4();

    const response = await axios.post(
      "https://api.flutterwave.com/v3/payments",
      {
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
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    await Donation.create({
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
  } catch (error: any) {
    console.error(error.response?.data || error);

    res.status(500).json({
      success: false,
      message: "Failed to initialize Flutterwave payment.",
    });
  }
};

// Verify Flutterwave payment
export const verifyFlutterwave = async (req: Request, res: Response) => {
  try {
    const { transactionId } = req.params;

    const response = await axios.get(
      `https://api.flutterwave.com/v3/transactions/${transactionId}/verify`,
      {
        headers: {
          Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
        },
      },
    );

    const payment = response.data.data;

    const donation = await Donation.findOne({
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

      await createNotification({
        title: "Donation Received",
        message: `${donation.donor} donated ₦${donation.amount}.`,
        type: "Donation",
        link: "/admin/giving",
      });
    } else {
      donation.status = "Failed";
    }

    await donation.save();

    res.status(200).json({
      success: true,
      data: donation,
    });
  } catch (error: any) {
    console.error(error.response?.data || error);

    res.status(500).json({
      success: false,
      message: "Flutterwave verification failed.",
    });
  }
};
