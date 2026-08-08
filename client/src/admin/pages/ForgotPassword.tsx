import { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const toastId = toast.loading("Sending reset link...");

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        {
          email,
        },
      );

      toast.dismiss(toastId);
      toast.success(data.message);

      setEmail("");
    } catch (err: any) {
      toast.dismiss(toastId);

      toast.error(err.response?.data?.message || "Failed to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl"
      >
        <h1 className="text-center text-3xl font-bold text-slate-900">
          Forgot Password
        </h1>

        <p className="mt-3 text-center text-slate-600">
          Enter your admin email to receive a password reset link.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block font-medium">Email Address</label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4">
              <Mail className="text-slate-500" size={20} />

              <input
                type="email"
                required
                placeholder="admin@rockofsalvation.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent p-4 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-700 py-4 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/admin/login" className="text-blue-700 hover:underline">
            ← Back to Login
          </Link>
        </div>
      </motion.div>
    </main>
  );
};

export default ForgotPassword;
