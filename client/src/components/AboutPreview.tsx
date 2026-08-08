import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Church, HeartHandshake } from "lucide-react";

import { churchInfo } from "../data/church";

const AboutPreview = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white py-28">
      {/* Background Decorations */}

      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-100 opacity-60 blur-3xl" />

      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-sky-100 opacity-60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3">
              <Church className="text-blue-700" />

              <span className="font-semibold uppercase tracking-[0.3em] text-blue-700">
                About Us
              </span>
            </div>

            <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">
              {churchInfo.about.title}
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-600">
              {churchInfo.about.mission}
            </p>

            {/* Vision Card */}

            <div className="mt-10 rounded-3xl border-l-4 border-blue-700 bg-blue-50 p-8 shadow-sm">
              <div className="flex items-start gap-4">
                <HeartHandshake className="mt-1 text-blue-700" size={28} />

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Our Vision
                  </h3>

                  <p className="mt-4 leading-8 text-slate-600">
                    {churchInfo.about.vision}
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-700 to-sky-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Learn More
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {churchInfo.about.values.map((value, index) => (
              <motion.div
                key={value}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                  <CheckCircle2 className="text-blue-700" size={30} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {value}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  We are committed to living out this value as we grow together
                  in Christ and impact our community with God's love.
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
