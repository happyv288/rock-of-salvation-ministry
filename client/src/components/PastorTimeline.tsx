import { motion } from "framer-motion";
import { Calendar, Cross } from "lucide-react";

import type { Pastor } from "../services/pastor.service";

type PastorTimelineProps = {
  pastor: Pastor;
};

const PastorTimeline = ({ pastor }: PastorTimelineProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 py-28">
      {/* Background Decorations */}
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-blue-100 blur-3xl opacity-60" />

      <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-sky-100 blur-3xl opacity-60" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-24 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3">
            <Calendar className="text-blue-700" />

            <span className="font-semibold uppercase tracking-[0.3em] text-blue-700">
              Ministry Journey
            </span>
          </div>

          <h2 className="mt-8 text-5xl font-black text-slate-900">
            A Journey of Faith & Service
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-600">
            Every season of ministry reflects God's faithfulness, unwavering
            dedication, and a lifelong commitment to advancing His Kingdom.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">
          {/* Vertical Line */}

          <div className="absolute left-5 top-0 h-full w-1 rounded-full bg-gradient-to-b from-blue-700 via-sky-500 to-blue-700 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-20">
            {pastor.timeline.map((item, index) => (
              <motion.div
                key={`${item.year}-${index}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className={`relative flex ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                {/* Timeline Node */}

                <div className="absolute left-5 top-12 -translate-x-1/2 md:left-1/2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 shadow-2xl ring-8 ring-white">
                    <Cross className="h-6 w-6 text-white" />
                  </div>
                </div>

                {/* Card */}

                <div
                  className={`ml-16 w-full md:ml-0 md:w-[46%] ${
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <motion.div
                    whileHover={{
                      y: -8,
                    }}
                    className="rounded-3xl border border-white bg-white/90 p-8 shadow-xl backdrop-blur"
                  >
                    {/* Year */}

                    <div className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-700 to-sky-600 px-5 py-2 text-lg font-bold text-white shadow-lg">
                      {item.year}
                    </div>

                    {/* Title */}

                    <h3 className="mt-6 text-3xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    {/* Description */}

                    <p className="mt-5 leading-8 text-slate-600">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Quote */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-24 max-w-4xl rounded-3xl bg-gradient-to-r from-blue-700 to-sky-600 px-10 py-12 text-center text-white shadow-2xl"
        >
          <h3 className="text-3xl font-bold">
            "Faithfulness is measured one step of obedience at a time."
          </h3>

          <p className="mt-6 text-lg leading-8 text-blue-100">
            Every milestone in ministry is a testimony of God's grace and His
            unfailing faithfulness through every season.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PastorTimeline;
