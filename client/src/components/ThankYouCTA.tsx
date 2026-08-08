import { motion } from "framer-motion";
import { HeartHandshake, Heart, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const ThankYouCTA = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 py-24 text-white lg:py-32">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [-30, 40, -30],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
        />

        <motion.div
          animate={{
            x: [40, -40, 40],
            y: [20, -20, 20],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur"
        >
          <HeartHandshake size={48} />
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 backdrop-blur"
        >
          <Sparkles size={18} />
          <span className="text-sm font-semibold uppercase tracking-widest">
            Thank You
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-4xl font-extrabold leading-tight md:text-6xl"
        >
          Thank You For
          <span className="block text-cyan-300">
            Partnering With God's Work
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-blue-100"
        >
          Your generosity enables Rock of Salvation Worldwide Ministry to reach
          more lives with the Gospel, disciple believers, support missions,
          empower communities, and bring hope through the love of Jesus Christ.
          Every seed you sow makes an eternal impact.
        </motion.p>

        {/* Appreciation Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mx-auto mt-14 max-w-4xl rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"
        >
          <Heart
            className="mx-auto text-red-400"
            size={42}
          />

          <h3 className="mt-6 text-2xl font-bold">
            We Appreciate Your Faithfulness
          </h3>

          <p className="mt-5 leading-8 text-blue-100">
            We pray that the Lord richly blesses you, increases you on every
            side, and rewards your faithfulness. May your giving become a
            continual testimony of God's goodness and abundant provision.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="mt-14 flex flex-wrap justify-center gap-5"
        >
          <Link
            to="/prayer"
            className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
          >
            Request Prayer
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition duration-300 hover:bg-white hover:text-blue-700"
          >
            Contact the Church
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1 }}
          className="mt-16 text-sm tracking-wide text-blue-200"
        >
          "And God is able to bless you abundantly, so that in all things at all
          times, having all that you need, you will abound in every good work."
        </motion.p>

        <p className="mt-2 text-lg font-semibold text-cyan-300">
          — 2 Corinthians 9:8
        </p>
      </div>
    </section>
  );
};

export default ThankYouCTA;