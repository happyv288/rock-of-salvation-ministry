import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import authRoutes from "./routes/auth.routes";
import adminRoutes from "./routes/adminRoutes";
import sermonRoutes from "./routes/sermon.routes";
import { notFound, errorHandler } from "./middleware/error.middleware";
import eventRoutes from "./routes/event.routes";
import galleryRoutes from "./routes/gallery.routes";
import pastorRoutes from "./routes/pastor.routes";
import ministryRoutes from "./routes/ministry.routes";
import programRoutes from "./routes/program.routes";
import prayerRoutes from "./routes/prayer.routes";
import contactRoutes from "./routes/contact.routes";
import uploadRoutes from "./routes/uploadRoutes";
import dashboardRoutes from "./routes/dashboard.routes";
import givingRoutes from "./routes/giving.routes";
import settingsRoutes from "./routes/settings.routes";
import donationRoutes from "./routes/donation.routes";
import serviceRoutes from "./routes/service.route";
import notificationRoutes from "./routes/notification.routes";
import testimonyRoutes from "./routes/testimony.routes";
import branchRoutes from "./routes/branch.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/sermons", sermonRoutes);

app.use("/api/services", serviceRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/pastor", pastorRoutes);
app.use("/api/ministries", ministryRoutes);
app.use("/api/programs", programRoutes);
app.use("/api/prayers", prayerRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/giving", givingRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/testimonies", testimonyRoutes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use("/api/branches", branchRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;
