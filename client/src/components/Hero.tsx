import { motion } from "framer-motion";
import {
  ArrowDown,
  PlayCircle,
  CalendarDays,
  Users,
  Church,
  HandHeart,
} from "lucide-react";
// import CountUp from "react-countup";
import { Link } from "react-router-dom";
import { images } from "../data/images";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background Image */}
      <motion.img
        src={images.hero}
        alt="Rock of Salvation Worldwide Ministry"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 12,
          ease: "easeOut",
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/75 to-slate-950/80" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Floating Glow */}
      <motion.div
        animate={{
          y: [-30, 30, -30],
          x: [-25, 25, -25],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute left-0 top-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl"
      />

      <motion.div
        animate={{
          y: [40, -30, 40],
          x: [25, -25, 25],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
        }}
        className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-3xl"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-16 px-6 py-28 lg:flex-row">
        {/* LEFT SIDE */}
        <div className="max-w-3xl">
          {/* Live Badge */}
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 rounded-full border border-red-400/40 bg-white/10 px-6 py-3 text-white backdrop-blur-xl"
          >
            <span className="h-3 w-3 animate-ping rounded-full bg-red-500" />

            <span className="font-medium tracking-wide">
              LIVE Every Sunday • 7:00 AM
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-8 text-5xl font-black leading-tight text-white md:text-7xl"
          >
            Welcome Home
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-200 bg-clip-text text-transparent">
              Experience God's Presence
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.6,
            }}
            className="mt-8 max-w-2xl text-xl leading-9 text-slate-200"
          >
            Join a family of believers passionate about worship, prayer,
            biblical teaching and transforming lives through the love and power
            of Jesus Christ.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.9,
            }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <Link
              to="/events"
              className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-4 font-semibold text-white shadow-2xl transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/40"
            >
              Join Us This Sunday
            </Link>

            <Link
              to="/live"
              className="flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl transition hover:bg-white hover:text-blue-900"
            >
              <PlayCircle size={22} />
              Watch Live
            </Link>
          </motion.div>

          {/* Statistics */}
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
            <div className="text-center">
              <div className="text-2xl font-extrabold sm:text-4xl">5000+</div>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">Members</p>
            </div>

            <div className="text-center">
              <div className="text-2xl font-extrabold sm:text-4xl">28+</div>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                Years of Ministry
              </p>
            </div>

            <div className="text-center">
              <div className="text-2xl font-extrabold sm:text-4xl">50+</div>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                Community Outreach
              </p>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          className="hidden xl:block"
        >
          <div className="w-[380px] rounded-[32px] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-blue-600/20 p-3">
                <CalendarDays className="text-blue-300" size={32} />
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-200">
                  Next Service
                </p>

                <h3 className="mt-1 text-2xl font-bold text-white">
                  Sunday Worship
                </h3>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                <span className="text-2xl">📍</span>

                <div>
                  <p className="text-sm text-slate-300">Venue</p>

                  <h4 className="font-semibold text-white">
                    Rock of Salvation Auditorium
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                <span className="text-2xl">🕘</span>

                <div>
                  <p className="text-sm text-slate-300">Time</p>

                  <h4 className="font-semibold text-white">Sunday • 7:00 AM</h4>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                <span className="text-2xl">🎤</span>

                <div>
                  <p className="text-sm text-slate-300">Experience</p>

                  <h4 className="font-semibold text-white">
                    Worship • Word • Prayer
                  </h4>
                </div>
              </div>
            </div>

            <Link
              to="/events"
              className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-white py-4 font-semibold text-blue-700 transition duration-300 hover:scale-[1.02] hover:bg-blue-50"
            >
              View Upcoming Events
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 h-44 w-full bg-gradient-to-t from-white to-transparent" />

      {/* Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, 14, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-white"
      >
        <ArrowDown size={34} />
      </motion.div>
    </motion.section>
  );
};

export default Hero;
