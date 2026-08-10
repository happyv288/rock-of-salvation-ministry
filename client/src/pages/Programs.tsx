import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

import { programs } from "../data/programs";
import StaggerContainer from "../components/StaggerContainer";


const Programs = () => {
  return (
    <>
     
      <motion.main
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.8 }}
        className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 py-24"
      >
        {/* Background Decorations */}

        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-100 opacity-40 blur-3xl" />

        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-sky-200 opacity-30 blur-3xl" />

        <StaggerContainer>
          <div className="mx-auto max-w-7xl px-6">
            {/* Hero */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20 text-center"
            >
              <CalendarDays className="mx-auto h-16 w-16 text-blue-700" />

              <span className="mt-5 inline-block text-sm font-semibold uppercase tracking-[0.35em] text-blue-700">
                Weekly Programs
              </span>

              <h1 className="mt-5 text-5xl font-bold text-slate-900">
                Grow With Us Every Week
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                Every gathering is an opportunity to worship, learn God's Word,
                pray together, and experience His presence. We invite you to
                join us in person or online throughout the week.
              </p>
            </motion.div>

            {/* Program Cards */}

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
              {programs.map((program, index) => {
                const Icon = program.icon;

                return (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -10 }}
                    className="rounded-3xl border border-blue-100 bg-white/80 p-8 shadow-lg backdrop-blur transition-all duration-300 hover:shadow-2xl"
                  >
                    {/* Icon */}

                    <div className="mb-7 flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg">
                      {Icon && <Icon className="h-8 w-8" />}
                    </div>

                    {/* Title */}

                    <h2 className="text-2xl font-bold text-slate-900">
                      {program.title}
                    </h2>

                    {/* Day */}

                    <div className="mt-5 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                      {program.day}
                    </div>

                    {/* Time */}

                    <div className="mt-3 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                      {program.time}
                    </div>

                    {/* Description */}

                    <p className="mt-6 leading-7 text-slate-600">
                      {program.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom CTA */}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-20 rounded-3xl bg-gradient-to-r from-blue-700 to-sky-600 px-8 py-14 text-center text-white shadow-xl"
            >
              <h2 className="text-4xl font-bold">Everyone is Welcome</h2>

              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
                Whether you are visiting for the first time or have been part of
                our church family for years, we would love to worship with you.
                Come expecting God's presence, powerful worship, biblical
                teaching, and life-changing encounters.
              </p>
            </motion.div>
          </div>
        </StaggerContainer>
      </motion.main>
    </>
  );
};

export default Programs;
