import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { changePassword } from "../../services/auth.service";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const toastId = toast.loading("Changing password...");
      await changePassword(currentPassword, newPassword);

      toast.dismiss(toastId);
      toast.success("Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to change password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-xl"
    >
      <button
        onClick={() => navigate("/admin/settings")}
        className="mb-4 flex items-center text-blue-700 hover:text-blue-800"
      >
        <ArrowLeft size={20} />
        <span className="ml-2">Back to Settings</span>
      </button>

      <h1 className="text-3xl font-bold text-slate-900">Change Password</h1>

      <p className="mt-2 text-slate-500">Update your administrator password.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {/* Current Password */}
        <div>
          <label className="mb-2 block font-medium">Current Password</label>

          <div className="flex items-center rounded-xl border px-4">
            <Lock size={20} className="text-slate-500" />

            <input
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full bg-transparent p-4 outline-none"
              required
            />

            <button type="button" onClick={() => setShowCurrent(!showCurrent)}>
              {showCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div>
          <label className="mb-2 block font-medium">New Password</label>

          <div className="flex items-center rounded-xl border px-4">
            <Lock size={20} className="text-slate-500" />

            <input
              type={showNew ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-transparent p-4 outline-none"
              required
            />

            <button type="button" onClick={() => setShowNew(!showNew)}>
              {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="mb-2 block font-medium">Confirm Password</label>

          <div className="flex items-center rounded-xl border px-4">
            <Lock size={20} className="text-slate-500" />

            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-transparent p-4 outline-none"
              required
            />

            <button type="button" onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-700 py-4 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
        >
          {loading ? "Updating..." : "Change Password"}
        </button>
      </form>
    </motion.div>
  );
};

export default ChangePassword;
