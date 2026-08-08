import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Quote, ArrowRight, CalendarDays, User } from "lucide-react";

import { getTestimonies, type Testimony } from "../services/testimony.service";

const Testimonies = () => {
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonies = async () => {
      try {
        const data = await getTestimonies();

        setTestimonies(data);
      } catch (error) {
        console.error("Failed to load testimonies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonies();
  }, []);

  if (loading) {
    return (
      <section className="py-24 text-center">
        <h2 className="text-2xl font-semibold text-slate-700">
          Loading testimonies...
        </h2>
      </section>
    );
  }

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3">
            <Quote className="text-blue-700" size={20} />

            <span className="font-semibold text-blue-700">
              Life Changing Testimonies
            </span>
          </div>

          <h2 className="mt-8 text-5xl font-black text-slate-900">
            What God Has Done
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every testimony is a reminder that God is still working miracles. Be
            encouraged as you read how lives have been transformed.
          </p>
        </motion.div>

        {/* Testimony Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonies.map((testimony, index) => (
            <motion.div
              key={testimony._id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:shadow-2xl"
            >
              {/* Image */}
              {testimony.image && (
                <img
                  src={testimony.image}
                  alt={testimony.title}
                  className="h-60 w-full object-cover"
                />
              )}

              <div className="p-8">
                {/* Category */}
                <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                  {testimony.category}
                </span>

                {/* Title */}
                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {testimony.title}
                </h3>

                {/* Name */}
                <div className="mt-4 flex items-center gap-2 text-blue-700">
                  <User size={18} />

                  <span className="font-semibold">{testimony.fullName}</span>
                </div>

                {/* Date */}
                <div className="mt-3 flex items-center gap-2 text-slate-500">
                  <CalendarDays size={17} />

                  <span>
                    {new Date(testimony.createdAt || "").toLocaleDateString()}
                  </span>
                </div>

                {/* Testimony */}
                <p className="mt-6 line-clamp-5 leading-8 text-slate-600">
                  {testimony.testimony}
                </p>

                <div className="mt-8 border-t pt-6">
                  <Link
                    to="/share-testimony"
                    className="inline-flex items-center gap-3 font-semibold text-blue-700 transition hover:text-indigo-700"
                  >
                    Share Your Testimony
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Empty State */}
          {testimonies.length === 0 && (
            <div className="col-span-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-dashed border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 px-8 py-20 text-center shadow-sm"
              >
                <Quote size={48} className="mx-auto mb-6 text-blue-700" />

                <h3 className="text-4xl font-bold text-slate-900">
                  Share What God Has Done
                </h3>

                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                  Every testimony glorifies God and strengthens the faith of
                  others. We'd love to hear how God has been working in your
                  life.
                </p>

                <Link
                  to="/share-testimony"
                  className="mt-10 inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-800"
                >
                  Share Your Testimony
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonies;
