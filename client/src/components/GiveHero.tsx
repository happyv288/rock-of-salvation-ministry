import { motion } from "framer-motion";
import {
  Heart,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  Landmark,
} from "lucide-react";
import { Link } from "react-router-dom";

const GiveHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-28 lg:py-36">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [-40, 40, -40],
            y: [-30, 30, -30],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        />

        <motion.div
          animate={{
            x: [30, -30, 30],
            y: [40, -40, 40],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/20 blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-blue-200 backdrop-blur"
          >
            <Heart size={18} />
            Cheerful Giving
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-7xl"
          >
            Honor God
            <span className="block bg-gradient-to-r from-blue-300 to-cyan-200 bg-clip-text text-transparent">
              Through Giving
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-slate-300"
          >
            Your generosity helps us spread the Gospel, reach communities,
            support missions, care for those in need, and advance God's Kingdom
            across the world.
          </motion.p>

          {/* Scripture */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
          >
            <p className="text-lg italic leading-8 text-blue-100">
              "Each one must give as he has decided in his heart, not
              reluctantly or under compulsion, for God loves a cheerful giver."
            </p>

            <p className="mt-4 font-semibold text-cyan-300">
              — 2 Corinthians 9:7
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-5"
          >
            <a
              href="#giving-options"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1"
            >
              <CreditCard size={20} />
              Give Now
            </a>

            <Link
              to="/give/bank-transfer"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white hover:text-blue-900"
            >
              <Landmark size={20} />
              Bank Details
            </Link>
          </motion.div>
        </div>

        {/* Right Card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-blue-700 p-4">
              <ShieldCheck className="text-white" size={34} />
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-blue-200">
                Secure Giving
              </p>

              <h2 className="text-2xl font-bold text-white">Safe & Trusted</h2>
            </div>
          </div>

          <div className="mt-10 space-y-6">
            <div className="rounded-2xl bg-white/10 p-5">
              <h3 className="font-semibold text-white">Encrypted Payments</h3>

              <p className="mt-2 text-blue-100">
                All online transactions are protected with secure encryption.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-5">
              <h3 className="font-semibold text-white">
                Multiple Giving Options
              </h3>

              <p className="mt-2 text-blue-100">
                Give via bank transfer, Paystack, Flutterwave or other secure
                payment methods.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-5">
              <h3 className="font-semibold text-white">Kingdom Impact</h3>

              <p className="mt-2 text-blue-100">
                Every gift supports evangelism, discipleship, outreach,
                missions, and community development.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white py-4 font-semibold text-blue-700 transition duration-300 hover:bg-slate-100"
          >
            Contact Finance Office
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GiveHero;
