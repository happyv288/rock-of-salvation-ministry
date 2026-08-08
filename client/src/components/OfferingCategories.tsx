import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { givingCategories } from "../data/givingCategories";

const OfferingCategories = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            Ways to Give
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Giving Categories
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Whether you're giving your tithe, supporting missions,
            contributing to a building project or simply expressing gratitude,
            every gift helps advance God's Kingdom.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {givingCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
              >
                {/* Top */}
                <div
                  className={`bg-gradient-to-r ${category.color} p-8 text-white`}
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                    <Icon size={38} />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold">
                    {category.title}
                  </h3>
                </div>

                {/* Body */}
                <div className="p-8">
                  <p className="leading-8 text-slate-600">
                    {category.description}
                  </p>

                  <Link
                    to={`/give/${category.slug}`}
                    className="mt-8 flex w-full items-center justify-center rounded-2xl bg-blue-700 py-4 font-semibold text-white transition hover:bg-blue-800"
                  >
                    Give Towards This
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 p-10 text-center text-white shadow-2xl"
        >
          <h3 className="text-3xl font-bold">
            Every Gift Makes a Difference
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Your generosity helps us proclaim the Gospel, disciple believers,
            support missions, care for families, raise the next generation,
            and extend the love of Christ to communities around the world.
          </p>

          <a
            href="#giving-options"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
          >
            Choose a Giving Method
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default OfferingCategories;