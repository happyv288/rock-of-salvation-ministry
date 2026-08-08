import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import AnimatedCounter from "../components/AnimatedCounter";

import type { Pastor } from "../services/pastor.service";

type PastorBiographyProps = {
  pastor: Pastor;
};

const PastorBiography = ({ pastor }: PastorBiographyProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-blue-50 py-28">
      {/* Background Decorations */}
      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-100 opacity-40 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky-100 opacity-40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -left-6 -top-6 h-full w-full rounded-[36px] border-4 border-blue-100" />

            <img
              src={pastor.image}
              alt={pastor.name}
              className="relative h-[620px] w-full rounded-[36px] object-cover shadow-2xl"
            />

            <div className="absolute bottom-8 left-8 rounded-2xl bg-white/95 px-6 py-5 shadow-xl backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-700">
                Senior Pastor
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {pastor.name}
              </h3>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
              Meet Our Pastor
            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">
              A Life Dedicated to Serving God and Humanity
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-600">
              {pastor.biography}
            </p>

            {/* Quote */}
            <div className="mt-10 rounded-3xl border-l-4 border-blue-700 bg-white p-8 shadow-lg">
              <Quote className="mb-4 h-10 w-10 text-blue-700" />

              <p className="text-lg italic leading-8 text-slate-700">
                "Our greatest calling is to lead people into a deeper
                relationship with Jesus Christ and to raise believers who will
                impact their generation for God's Kingdom."
              </p>
            </div>

            {/* Statistics */}
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition"
              >
                <h3 className="text-4xl font-black text-blue-700">
                  <AnimatedCounter
                    value={pastor.yearsInMinistry ?? 0}
                    suffix="+"
                  />
                </h3>

                <p className="mt-3 text-slate-600">Years of Ministry</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition"
              >
                <h3 className="text-4xl font-black text-blue-700">
                  <AnimatedCounter value={pastor.churchesPlanted ?? 0} />
                </h3>

                <p className="mt-3 text-slate-600">Churches Planted</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition"
              >
                <h3 className="text-4xl font-black text-blue-700">
                  <AnimatedCounter value={pastor.countriesReached ?? 0} />
                </h3>

                <p className="mt-3 text-slate-600">Nations Reached</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition"
              >
                <h3 className="text-4xl font-black text-blue-700">
                  <AnimatedCounter value={pastor.booksWritten ?? 0} />
                </h3>

                <p className="mt-3 text-slate-600">Books Written</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PastorBiography;
