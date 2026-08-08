import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Quote, Cross } from "lucide-react";

import type { Pastor } from "../services/pastor.service";

type PastorWelcomeProps = {
  pastor: Pastor;
};

const PastorWelcome = ({ pastor }: PastorWelcomeProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28">
      {/* Background Decoration */}
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-100 opacity-50 blur-3xl" />

      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-sky-100 opacity-50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-[36px] bg-gradient-to-br from-blue-600 to-sky-400 opacity-20 blur-2xl" />

          <img
            src={pastor.image}
            alt={pastor.name}
            className="relative h-[480px] w-full rounded-[32px] object-cover shadow-[0_30px_60px_rgba(0,0,0,0.2)] lg:h-[620px]"
          />

          {/* Floating Card */}
          <div className="absolute -bottom-8 left-8 rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-700 p-3">
                <Cross className="h-6 w-6 text-white" />
              </div>

              <div>
                <h4 className="font-bold text-slate-900">
                  Faith • Hope • Love
                </h4>

                <p className="text-sm text-slate-500">
                  Sharing God's love every day
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3">
            <Quote className="text-blue-700" />

            <span className="font-semibold uppercase tracking-[0.3em] text-blue-700">
              Welcome Message
            </span>
          </div>

          <h2 className="mt-8 text-5xl font-black leading-tight text-slate-900">
            A Place Where Lives Are Transformed
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-600">
            {pastor.introduction}
          </p>

          <p className="mt-6 text-lg leading-9 text-slate-600">
            {pastor.biography}
          </p>

          {/* Quote */}
          <div className="mt-10 rounded-3xl border-l-4 border-blue-700 bg-blue-50 p-8">
            <Quote className="mb-4 h-10 w-10 text-blue-700" />

            <p className="italic leading-8 text-slate-700">
              "Our greatest desire is to see every life transformed by the love,
              grace, and power of Jesus Christ. We invite you to worship, grow,
              and experience God's presence with us."
            </p>
          </div>

          {/* Pastor */}
          <div className="mt-10 border-t border-slate-200 pt-8">
            <h3 className="text-3xl font-bold text-slate-900">{pastor.name}</h3>

            <p className="mt-2 text-xl font-semibold text-blue-700">
              {pastor.title}
            </p>
          </div>

          {/* CTA */}
          <Link
            to="/pastor"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-700 to-sky-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Meet Our Pastor
            <ArrowRight
              size={20}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PastorWelcome;
