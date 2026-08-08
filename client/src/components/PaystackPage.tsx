import { motion } from "framer-motion";
import {
  CreditCard,
  ShieldCheck,
  HeartHandshake,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const categories = [
  "Tithe",
  "Offering",
  "Thanksgiving",
  "Seed",
  "Building Fund",
  "Mission",
];

const PaystackPage = () => {
  const [formData, setFormData] = useState({
    donor: "",
    email: "",
    phone: "",
    amount: "",
    category: "Offering",
    anonymous: false,
    method: "Paystack",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCategory = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      category,
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/donations/initialize/paystack",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (data.success) {
        window.location.href = data.paymentUrl;
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to initialize payment.");
    }
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-4xl px-6">
        {/* Back */}
        <Link
          to="/give"
          className="mb-8 inline-flex items-center gap-2 font-medium text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Giving
        </Link>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-to-r from-emerald-600 to-green-700 p-10 text-white shadow-xl"
        >
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white/20 p-5">
              <CreditCard size={40} />
            </div>

            <div>
              <h1 className="text-4xl font-bold">Give with Paystack</h1>

              <p className="mt-3 text-emerald-100">
                Fast, secure and trusted online giving using Paystack.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 rounded-3xl bg-white p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold text-slate-900">
            Donation Details
          </h2>

          {/* Category */}
          <div className="mt-8">
            <label className="mb-3 block font-semibold">
              Donation Category
            </label>

            <div className="grid gap-3 md:grid-cols-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategory(category)}
                  className={`rounded-xl border px-5 py-4 transition ${
                    formData.category === category
                      ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 hover:border-emerald-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div className="mt-8">
            <label className="mb-3 block font-semibold">Amount (₦)</label>

            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="5000"
              className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-emerald-500"
            />
          </div>

          {/* Name */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-3 block font-semibold">Full Name</label>

              <input
                name="donor"
                value={formData.donor}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-3 block font-semibold">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@email.com"
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="mt-8">
            <label className="mb-3 block font-semibold">Phone Number</label>

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+234..."
              className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-emerald-500"
            />
          </div>

          {/* Anonymous */}
          <div className="mt-8">
            <label className="mb-3 block font-semibold">
              Give money Anonymoously
            </label>

            <input
              type="checkbox"
              name="anonymous"
              checked={formData.anonymous}
              onChange={handleChange}
            />
          </div>

          {/* Secure */}
          <div className="mt-10 rounded-2xl bg-emerald-50 p-6">
            <div className="flex items-start gap-4">
              <ShieldCheck size={28} className="text-emerald-600" />

              <div>
                <h3 className="font-bold text-emerald-700">Secure Payment</h3>

                <p className="mt-2 text-slate-600">
                  All transactions are securely processed through Paystack using
                  industry-standard encryption.
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-600 py-4 text-lg font-semibold text-white transition hover:bg-emerald-700"
          >
            <HeartHandshake size={22} />
            Proceed to Paystack
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PaystackPage;
