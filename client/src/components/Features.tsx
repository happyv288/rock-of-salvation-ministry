import { motion } from "framer-motion";
import { features } from "../data/features";

const Features = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-blue-50 py-28">
      {/* Background Decorations */}
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-blue-100 opacity-40 blur-3xl" />

      <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-sky-200 opacity-30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
            Why Worship With Us
          </span>

          <h2 className="mt-8 text-5xl font-black text-slate-900">
            A Church Where Faith Comes Alive
          </h2>

          <p className="mx-auto mt-6 text-lg leading-8 text-slate-600">
            At Rock of Salvation Worldwide Ministry, we are passionate about
            helping people encounter Jesus Christ, grow spiritually, and build
            meaningful relationships through worship, the Word of God, prayer,
            and genuine Christian fellowship.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white/90 p-8 shadow-lg backdrop-blur transition-all duration-300 hover:border-blue-300 hover:shadow-2xl"
              >
                {/* Top Accent */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 to-sky-500" />

                {/* Icon */}
                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 to-sky-500 text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl">
                  <Icon className="h-8 w-8" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-5 leading-8 text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-24 rounded-[32px] bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 px-8 py-16 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl font-bold">
            Become Part of Our Church Family
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Whether you are visiting for the first time, looking for a church
            home, or seeking a deeper relationship with Jesus Christ, you are
            warmly welcome. Come and experience heartfelt worship, sound
            biblical teaching, fervent prayer, genuine fellowship, and the
            transforming power of God.
          </p>

          <a
            href="/contact"
            className="mt-10 inline-flex items-center rounded-full bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
          >
            Plan Your Visit
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
