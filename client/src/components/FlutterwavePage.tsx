import { motion } from "framer-motion";
import {
  Wallet,
  ShieldCheck,
  Globe,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

import { initializeDonation } from "../services/donation.service";

const categories = [
  "Tithe",
  "Offering",
  "Thanksgiving",
  "Seed",
  "Building Fund",
  "Mission",
];

const FlutterwavePage = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    category: "Offering",
    amount: "",
    name: "",
    email: "",
    phone: "",
    anonymous: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleCategory = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      category,
    }));
  };

  const handleDonate = async () => {
    if (!formData.amount) {
      return toast.error("Please enter an amount.");
    }

    if (!formData.anonymous) {
      if (!formData.name) {
        return toast.error("Please enter your name.");
      }

      if (!formData.email) {
        return toast.error("Please enter your email.");
      }
    }

    try {
      setLoading(true);

      const response = await initializeDonation({
        ...formData,
        amount: Number(formData.amount),
      });

      toast.success("Redirecting to Flutterwave...");

      window.location.href = response.paymentLink;
    } catch (error) {
      console.error(error);
      toast.error("Unable to initialize payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-4xl px-6">

        <Link
          to="/give"
          className="mb-8 inline-flex items-center gap-2 font-medium text-orange-600 hover:text-orange-700"
        >
          <ArrowLeft size={18} />
          Back to Giving
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-to-r from-amber-500 to-orange-600 p-10 text-white shadow-xl"
        >
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white/20 p-5">
              <Wallet size={40} />
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                Give with Flutterwave
              </h1>

              <p className="mt-3 text-orange-100">
                Secure local and international giving powered by Flutterwave.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 rounded-3xl bg-white p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold text-slate-900">
            Donation Details
          </h2>

          <div className="mt-8">
            <label className="mb-3 block font-semibold">
              Donation Category
            </label>

            <div className="grid gap-3 md:grid-cols-3">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => handleCategory(category)}
                  className={`rounded-xl border px-5 py-4 transition ${
                    formData.category === category
                      ? "border-orange-500 bg-orange-50 text-orange-600"
                      : "border-slate-200 hover:border-orange-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <label className="mb-3 block font-semibold">
              Amount (₦)
            </label>

            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="5000"
              className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-orange-500"
            />
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-3 block font-semibold">
                Full Name
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                disabled={formData.anonymous}
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-orange-500 disabled:bg-slate-100"
              />
            </div>

            <div>
              <label className="mb-3 block font-semibold">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@email.com"
                disabled={formData.anonymous}
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-orange-500 disabled:bg-slate-100"
              />
            </div>
          </div>

          <div className="mt-8">
            <label className="mb-3 block font-semibold">
              Phone Number
            </label>

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+234..."
              className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-orange-500"
            />
          </div>

          <label className="mt-8 flex items-center gap-3">
            <input
              type="checkbox"
              name="anonymous"
              checked={formData.anonymous}
              onChange={handleChange}
            />
            Give anonymously
          </label>

          <div className="mt-10 rounded-2xl bg-orange-50 p-6">
            <div className="flex items-start gap-4">
              <ShieldCheck
                size={28}
                className="text-orange-600"
              />

              <div>
                <h3 className="font-bold text-orange-700">
                  Secure International Payment
                </h3>

                <p className="mt-2 text-slate-600">
                  Flutterwave enables secure payments using debit cards,
                  bank transfer and multiple currencies.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-5 text-center">
              <Globe className="mx-auto mb-3 text-orange-600" size={28} />
              <h4 className="font-semibold">Global</h4>
              <p className="mt-1 text-sm text-slate-500">
                Accept donations worldwide.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 text-center">
              <ShieldCheck className="mx-auto mb-3 text-orange-600" size={28} />
              <h4 className="font-semibold">Secure</h4>
              <p className="mt-1 text-sm text-slate-500">
                Enterprise-grade security.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 text-center">
              <Wallet className="mx-auto mb-3 text-orange-600" size={28} />
              <h4 className="font-semibold">Multiple Options</h4>
              <p className="mt-1 text-sm text-slate-500">
                Cards, transfers and mobile money.
              </p>
            </div>
          </div>

          <button
            onClick={handleDonate}
            disabled={loading}
            className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-orange-600 py-4 text-lg font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Wallet size={22} />
            {loading ? "Redirecting..." : "Proceed to Flutterwave"}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FlutterwavePage;