import { motion } from "framer-motion";
import { Quote, Heart, Sparkles } from "lucide-react";

const GivingScripture = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-950 py-24 text-white lg:py-32">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [-40, 40, -40],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        />

        <motion.div
          animate={{
            x: [30, -30, 30],
            y: [40, -40, 40],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-2 backdrop-blur"
        >
          <Sparkles size={18} />
          <span className="text-sm font-semibold uppercase tracking-widest">
            God's Word on Giving
          </span>
        </motion.div>

        {/* Quote Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <div className="rounded-full bg-white/10 p-6 backdrop-blur">
            <Quote size={42} />
          </div>
        </motion.div>

        {/* Scripture */}
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-10 text-3xl font-bold leading-relaxed md:text-5xl"
        >
          "Each one must give as he has decided in his heart,
          <br className="hidden md:block" />
          not reluctantly or under compulsion,
          <br className="hidden md:block" />
          for God loves a cheerful giver."
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 text-2xl font-semibold text-cyan-300"
        >
          — 2 Corinthians 9:7
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 120 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 h-1 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400"
        />

        {/* Encouragement */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 max-w-3xl text-lg leading-8 text-slate-300"
        >
          Giving is more than a financial act—it is an act of worship, faith,
          and gratitude. Every gift sown into God's Kingdom helps spread the
          Gospel, serve communities, disciple believers, and transform lives
          through the love of Jesus Christ.
        </motion.p>

        {/* Bottom Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-3xl rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <Heart size={42} className="text-red-400" />

            <h3 className="text-2xl font-bold">
              Give with Joy, Give with Purpose
            </h3>

            <p className="leading-8 text-blue-100">
              We sincerely appreciate every seed you sow into this ministry.
              Your generosity enables us to continue sharing God's Word,
              reaching souls, supporting missions, and impacting lives for His
              glory.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GivingScripture;
