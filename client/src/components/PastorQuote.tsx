import { motion } from "framer-motion";
import { Quote } from "lucide-react";

import type { Pastor } from "../services/pastor.service";

type PastorQuoteProps = {
  pastor: Pastor;
};

const PastorQuote = ({ pastor }: PastorQuoteProps) => {
  return (
    <section className="bg-blue-700 py-24 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-white/10 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12 lg:p-16"
        >
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-white/20 p-5">
              <Quote size={42} />
            </div>
          </div>

          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
            Favorite Scripture
          </span>

          <blockquote className="mx-auto mt-8 max-w-4xl text-2xl font-medium leading-relaxed sm:text-3xl lg:text-4xl">
            "{pastor.scripture}"
          </blockquote>

          <p className="mt-8 text-lg font-semibold text-blue-100">
            — {pastor.verse}
          </p>

          <div className="mx-auto mt-10 h-1 w-24 rounded-full bg-white/40" />

          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
            {pastor.scriptureMessage}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PastorQuote;
