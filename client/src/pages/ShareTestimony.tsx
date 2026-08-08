import { useState } from "react";
import { motion } from "framer-motion";
import { Send, HeartHandshake } from "lucide-react";
import toast from "react-hot-toast";

import { submitTestimony } from "../services/testimony.service";

const ShareTestimony = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    title: "",
    category: "",
    testimony: "",
    image: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      await submitTestimony(formData);

      toast.success("Thank you! Your testimony has been submitted for review.");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        title: "",
        category: "",
        testimony: "",
        image: "",
      });
    } catch (error) {
      console.error(error);

      toast.error("Unable to submit testimony.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="mb-5 inline-flex rounded-full bg-blue-100 p-4">
            <HeartHandshake className="text-blue-700" size={32} />
          </div>

          <h1 className="text-4xl font-black text-slate-900">
            Share Your Testimony
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Tell us what God has done in your life. Your testimony can encourage
            and strengthen the faith of others.
          </p>
        </motion.div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-8 shadow-xl"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {/* Full Name */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Full Name *
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+234..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              >
                <option value="">Select Category</option>

                <option value="Healing">Healing</option>

                <option value="Deliverance">Deliverance</option>

                <option value="Salvation">Salvation</option>

                <option value="Financial Breakthrough">
                  Financial Breakthrough
                </option>

                <option value="Thanksgiving">Thanksgiving</option>

                <option value="Miracle">Miracle</option>

                <option value="Others">Others</option>
              </select>
            </div>

            {/* Title */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold text-slate-700">
                Testimony Title *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Give your testimony a title"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>
            {/* Testimony */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold text-slate-700">
                Your Testimony *
              </label>

              <textarea
                name="testimony"
                value={formData.testimony}
                onChange={handleChange}
                required
                rows={7}
                placeholder="Share what God has done in your life..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>

            {/* Image URL */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold text-slate-700">
                Image URL (Optional)
              </label>

              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
              />
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={20} />

              {loading ? "Submitting..." : "Share Testimony"}
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Every testimony is reviewed by the church before it is published to
            encourage others.
          </p>
        </form>
      </div>
    </section>
  );
};

export default ShareTestimony;
