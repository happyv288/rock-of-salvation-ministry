import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const toastId = toast.loading("Signing in...");

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        },
      );

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.dismiss(toastId);
      toast.success("Login successful. Welcome back!");

      navigate("/admin/dashboard");
    } catch (err: any) {
      const message =
        err.response?.data?.message || "Invalid email or password.";

      setError(message);

      toast.dismiss(toastId);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl"
      >
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900">Admin Login</h1>

          <p className="mt-3 text-slate-600">
            Rock of Salvation Worldwide Ministry
          </p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="mb-2 block font-medium">Email</label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4">
              <Mail className="text-slate-500" size={20} />

              <input
                type="email"
                placeholder="admin@rockofsalvation.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent p-4 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">Password</label>

            <div className="flex items-center rounded-xl border border-slate-300 px-4">
              <Lock className="text-slate-500" size={20} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent p-4 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} className="text-slate-500" />
                ) : (
                  <Eye size={20} className="text-slate-500" />
                )}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="mt-2 text-right">
              <button
                type="button"
                onClick={() => navigate("/admin/forgot-password")}
                className="text-sm font-medium text-blue-700 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          </div>

          {error && <p className="text-center text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-700 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </motion.div>
    </main>
  );
};

export default Login;
