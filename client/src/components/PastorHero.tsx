import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, HeartHandshake, Quote, Cross } from "lucide-react";

import type { Pastor } from "../services/pastor.service";

type PastorHeroProps = {
  pastor: Pastor;
};

const PastorHero = ({ pastor }: PastorHeroProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-900 to-slate-900 py-24 text-white lg:py-32">
      {/* Decorative Background */}
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-20 px-6 lg:flex-row">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 backdrop-blur">
            <Cross className="h-5 w-5 text-blue-300" />

            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
              Meet Our Pastor
            </span>
          </div>

          <h1 className="mt-8 text-5xl font-black leading-tight sm:text-6xl xl:text-7xl">
            {pastor.name}
          </h1>

          <p className="mt-5 text-2xl font-semibold text-blue-300">
            {pastor.title}
          </p>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-300">
            {pastor.introduction}
          </p>

          {/* Scripture */}
          <div className="mt-10 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <Quote className="mt-1 h-8 w-8 text-blue-300" />

            <div>
              <p className="italic leading-8 text-blue-100">
                "Shepherd the flock of God which is among you, serving as
                overseers..."
              </p>

              <p className="mt-2 font-semibold text-white">1 Peter 5:2</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-12 flex flex-col gap-5 sm:flex-row lg:justify-start">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-lg font-bold transition duration-300 hover:-translate-y-1 hover:bg-blue-700"
            >
              Contact Pastor
            </Link>

            <Link
              to="/sermons"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold backdrop-blur transition duration-300 hover:bg-white hover:text-slate-900"
            >
              Watch Sermons
              <ArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex flex-1 justify-center"
        >
          {/* Glow */}
          <div className="absolute h-[420px] w-[420px] rounded-full bg-blue-500/30 blur-3xl" />

          <div className="relative">
            <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-blue-500 to-sky-400 opacity-40 blur-xl" />

            <img
              src={pastor.image}
              alt={pastor.name}
              className="relative h-[430px] w-[320px] rounded-[32px] border-4 border-white/10 object-cover shadow-[0_25px_60px_rgba(0,0,0,0.45)] sm:h-[560px] sm:w-[420px]"
            />

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-8 -left-8 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-blue-600 p-4">
                  <HeartHandshake className="h-8 w-8 text-white" />
                </div>

                <div>
                  <h3 className="text-xl font-bold">Serving Christ</h3>

                  <p className="text-sm text-slate-300">
                    Leading people into God's purpose
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating Badge */}
            <div className="absolute -right-6 top-10 rounded-full bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-xl">
              Faith • Hope • Love
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PastorHero;
