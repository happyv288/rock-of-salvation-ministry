import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  HeartHandshake,
  CalendarDays,
  CreditCard,
  TrendingUp,
} from "lucide-react";

import { getGivingMethods } from "../../services/giving.service";
import { getDonationStats } from "../../services/donation.service";

const GivingStats = () => {
  const [methods, setMethods] = useState(0);

  const [stats, setStats] = useState({
    totalDonations: 0,
    completed: 0,
    pending: 0,
    failed: 0,
    totalAmount: 0,
    todayAmount: 0,
    monthAmount: 0,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log("Loading giving methods...");

        const methodsData = await getGivingMethods();
        console.log("Methods:", methodsData);

        setMethods(methodsData.length);

        console.log("Loading donation stats...");

        const donationStats = await getDonationStats();
        console.log("Donation Stats:", donationStats);

        setStats({
          totalDonations: donationStats.totalDonations ?? 0,
          completed: donationStats.completed ?? 0,
          pending: donationStats.pending ?? 0,
          failed: donationStats.failed ?? 0,
          totalAmount: donationStats.totalAmount ?? 0,
          todayAmount: donationStats.todayAmount ?? 0,
          monthAmount: donationStats.monthAmount ?? 0,
        });
      } catch (error) {
        console.error("GivingStats Error:", error);
      }
    };

    loadData();
  }, []);

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      {/* Total Giving */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-700 p-8 text-white shadow-xl xl:col-span-2"
      >
        <div className="flex items-center justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
            <Wallet size={34} />
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2">
            <TrendingUp size={18} />
            <span className="text-sm font-semibold">
              {stats.totalDonations} Donations
            </span>
          </div>
        </div>

        <p className="mt-8 text-lg text-emerald-100">Total Donations</p>

        <h2 className="mt-3 text-5xl font-extrabold tracking-tight">
          ₦{stats.totalAmount.toLocaleString()}
        </h2>

        <p className="mt-4 text-emerald-100">
          {stats.completed} completed donations
        </p>
      </motion.div>

      {/* Payment Methods */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="rounded-3xl bg-white p-8 shadow-lg"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
          <CreditCard size={32} />
        </div>

        <p className="mt-8 text-lg font-semibold text-slate-600">
          Payment Methods
        </p>

        <h2 className="mt-2 text-5xl font-bold text-slate-900">{methods}</h2>

        <p className="mt-5 leading-7 text-slate-500">Active giving methods</p>
      </motion.div>

      {/* Today's Giving */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="rounded-3xl bg-white p-8 shadow-lg"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
          <HeartHandshake size={30} />
        </div>

        <p className="mt-8 text-lg font-semibold text-slate-600">
          Today's Giving
        </p>

        <h2 className="mt-2 text-4xl font-bold text-slate-900">
          ₦{stats.todayAmount.toLocaleString()}
        </h2>

        <p className="mt-5 font-medium text-slate-500">
          {stats.pending} Pending • {stats.completed} Completed
        </p>
      </motion.div>

      {/* This Month */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="rounded-3xl bg-white p-8 shadow-lg"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
          <CalendarDays size={30} />
        </div>

        <p className="mt-8 text-lg font-semibold text-slate-600">This Month</p>

        <h2 className="mt-2 text-4xl font-bold text-slate-900">
          ₦{stats.monthAmount.toLocaleString()}
        </h2>

        <p className="mt-5 font-medium text-slate-500">
          Monthly giving summary
        </p>
      </motion.div>

      {/* Growth */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl"
      >
        <div className="flex items-center gap-4">
          <TrendingUp className="text-emerald-400" size={36} />

          <div>
            <p className="text-slate-400">Monthly Growth</p>
            <h2 className="text-4xl font-bold">{stats.totalDonations}</h2>
          </div>
        </div>

        <p className="mt-8 leading-7 text-slate-300">
          Completed: {stats.completed} <br />
          Pending: {stats.pending} <br />
          Failed: {stats.failed}
        </p>
      </motion.div>
    </div>
  );
};

export default GivingStats;
