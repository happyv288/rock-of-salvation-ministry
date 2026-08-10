import { useState } from "react";
import { motion } from "framer-motion";
import { Send, HeartHandshake } from "lucide-react";
import api from "../api/axois";
import toast from "react-hot-toast";
import SEO from "../components/SEO";

const Prayer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    prayer: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await api.post("/prayers", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        request: formData.prayer,
        anonymous: false,
      });

      console.log("Prayer request submitted:", response.data);

      setSubmitted(true);

      toast.success("Prayer request submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        prayer: "",
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error: any) {
      console.error("Prayer request error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to submit prayer request. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Prayer Request"
        description="Submit your prayer requests and connect with our prayer team at Rock of Salvation Worldwide Ministry."
        url="/prayer"
      />
      <main className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* Header */}
          <div className="mb-14 text-center">
            <HeartHandshake className="mx-auto h-16 w-16 text-blue-700" />

            <h1 className="mt-5 text-5xl font-bold text-slate-900">
              Prayer Request
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              We believe in the power of prayer. Share your request with us and
              our prayer team will stand with you.
            </p>

            <p className="mx-auto mt-6 max-w-2xl rounded-2xl bg-blue-50 px-6 py-4 text-blue-800 italic">
              "The prayer of a righteous person is powerful and effective."
              <br />
              <span className="font-semibold">— James 5:16</span>
            </p>
          </div>

          {/* Form Card */}
          <div className="mx-auto max-w-3xl rounded-3xl border border-blue-100 bg-white p-10 shadow-2xl">
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 rounded-xl border border-green-200 bg-green-50 p-5 text-green-700"
              >
                🙏 Your prayer request has been received successfully. Our
                prayer team will be praying with you.
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number (Optional)"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />

              <textarea
                rows={6}
                name="prayer"
                placeholder="Share your prayer request here..."
                value={formData.prayer}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                required
              />

              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                🔒 Your prayer request will be treated with confidentiality and
                shared only with our prayer team.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Send size={20} />

                {loading
                  ? "Submitting Prayer Request..."
                  : "Submit Prayer Request"}
              </button>
            </form>
          </div>
        </div>
      </main>
    </>
  );
};

export default Prayer;
