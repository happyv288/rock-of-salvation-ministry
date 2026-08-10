import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./Login";
import Dashboard from "./Dashboard";
import DashboardLayout from "./DashboardLayout";
import Sermons from "./Sermons";
import Events from "./Events";
import Gallery from "./Gallery";
import Ministries from "./Ministries";
import Pastor from "./Pastor";
import PrayerRequests from "./Prayer";
import Contacts from "./Contacts";
import Settings from "./Settings";
import Giving from "./Giving";
import NextService from "./NextService";

import ProtectedRoute from "../components/ProtectedRoute";
import ResetPassword from "./ResetPassword";
import ForgotPassword from "./ForgotPassword";
import ChangePassword from "./ChangePassword";
import AdminTestimonies from "./AdminTestimonies";
import AdminBranches from "./AdminBranches";

const AdminRoutes = () => {
  return (
    <Routes>
      {/* Login */}
      <Route path="login" element={<Login />} />

      {/* Redirect /admin to dashboard */}
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />

      {/* Protected Dashboard */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="sermons" element={<Sermons />} />
        <Route path="events" element={<Events />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="ministries" element={<Ministries />} />
        <Route path="testimonies" element={<AdminTestimonies />} />
        <Route path="pastor" element={<Pastor />} />
        <Route path="prayer-requests" element={<PrayerRequests />} />
        <Route path="next-service" element={<NextService />} />
        <Route path="giving" element={<Giving />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="settings" element={<Settings />} />
        <Route path="branches" element={<AdminBranches />} />
      </Route>

      {/* Unknown admin routes */}
      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />

      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="change-password" element={<ChangePassword />} />
    </Routes>
  );
};

export default AdminRoutes;
