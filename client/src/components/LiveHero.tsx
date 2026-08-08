import { motion } from "framer-motion";
import { PlayCircle, CalendarDays, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const LiveHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-32">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [-40, 40, -40],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        />

        <motion.div
          animate={{
            x: [30, -30, 30],
            y: [20, -20, 20],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 rounded-full border border-red-500/40 bg-white/10 px-5 py-2 text-white backdrop-blur-lg"
          >
            <span className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
            LIVE SERVICE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-7xl"
          >
            Worship With Us
            <span className="block bg-gradient-to-r from-blue-300 to-cyan-200 bg-clip-text text-transparent">
              Live From Anywhere
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-slate-300"
          >
            Join our live worship experience wherever you are in the world.
            Experience powerful praise, inspiring messages, heartfelt prayer,
            and life-changing encounters with God.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <a
              href="#live-stream"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1"
            >
              <PlayCircle size={22} />
              Watch Live
            </a>

            <Link
              to="/events"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white hover:text-blue-900"
            >
              View Services
              <ArrowRight size={18} />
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
              <CalendarDays className="text-white" size={30} />
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-blue-200">
                Next Broadcast
              </p>

              <h2 className="text-2xl font-bold text-white">
                Sunday Worship Service
              </h2>
            </div>
          </div>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4">
              <Clock className="text-blue-300" />

              <div>
                <p className="font-semibold text-white">Every Sunday</p>

                <p className="text-slate-300">9:00 AM - 12:00 PM</p>
              </div>
            </div>

            <div className="rounded-2xl bg-blue-600/20 p-5">
              <p className="text-sm uppercase tracking-wider text-blue-200">
                Streaming On
              </p>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-white/10 px-4 py-3 text-white">
                  ▶ YouTube Live
                </div>

                <div className="rounded-xl bg-white/10 px-4 py-3 text-white">
                  📘 Facebook Live
                </div>
              </div>
            </div>

            <Link
              to="/prayer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-white py-4 font-semibold text-blue-700 transition hover:bg-slate-100"
            >
              Request Prayer
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveHero;
