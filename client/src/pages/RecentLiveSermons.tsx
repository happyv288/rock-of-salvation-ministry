import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  PlayCircle,
  CalendarDays,
  ArrowRight,
  Mic2,
  User,
} from "lucide-react";

import {
  getSermons,
  type Sermon,
} from "../services/sermon.service";

const RecentLiveSermons = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSermons = async () => {
      try {
        const data = await getSermons();

        setSermons(
          Array.isArray(data)
            ? data
                .sort(
                  (a, b) =>
                    new Date(b.sermonDate).getTime() -
                    new Date(a.sermonDate).getTime()
                )
                .slice(0, 3)
            : []
        );
      } catch (error) {
        console.error("Failed to load sermons:", error);
        setSermons([]);
      } finally {
        setLoading(false);
      }
    };

    loadSermons();
  }, []);

  if (loading) {
    return (
      <section className="py-24 text-center">
        <h2 className="text-2xl font-semibold text-slate-700">
          Loading sermons...
        </h2>
      </section>
    );
  }
return (
  <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-24 lg:py-32">
    {/* Decorative Background */}
    <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-100 opacity-50 blur-3xl" />

    <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-100 opacity-50 blur-3xl" />

    <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-20 max-w-3xl text-center"
      >
        <div className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3">
          <Mic2 className="text-blue-700" size={20} />
          <span className="font-semibold text-blue-700">
            Previous Broadcasts
          </span>
        </div>

        <h2 className="mt-8 text-4xl font-black text-slate-900 md:text-6xl">
          Watch Our Recent
          <span className="block bg-gradient-to-r from-blue-700 via-sky-600 to-indigo-700 bg-clip-text text-transparent">
            Live Sermons
          </span>
        </h2>

        <p className="mt-8 text-lg leading-9 text-slate-600">
          Missed a service? Catch up on powerful worship, inspiring
          messages and life-changing teachings wherever you are.
        </p>
      </motion.div>

      {/* Empty State */}
      {sermons.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
          <h3 className="text-3xl font-bold text-slate-700">
            No Sermons Available
          </h3>

          <p className="mt-4 text-slate-500">
            New sermons will appear here after they are uploaded.
          </p>
        </div>
      ) : (
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {sermons.map((sermon, index) => (
            <motion.div
              key={sermon._id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:shadow-2xl"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden">
                <img
                  src={
                    sermon.image ||
                    "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=900&q=80"
                  }
                  alt={sermon.title}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition duration-300 group-hover:opacity-100">
                  <Link
                    to={`/sermons/${sermon._id}`}
                    className="rounded-full bg-white p-5 text-blue-700 shadow-xl transition hover:scale-110"
                  >
                    <PlayCircle size={34} fill="currentColor" />
                  </Link>
                </div>

                {sermon.featured && (
                  <div className="absolute left-5 top-5 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">
                    FEATURED
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
                    {sermon.category}
                  </span>

                  <span className="text-sm text-slate-500">
                    {new Date(sermon.sermonDate).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-2xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-700">
                  {sermon.title}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-blue-700">
                  <User size={18} />
                  <span className="font-semibold">
                    {sermon.speaker}
                  </span>
                </div>

                <p className="mt-5 line-clamp-3 text-slate-600">
                  {sermon.description}
                </p>

                <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
                  <CalendarDays size={18} className="text-blue-700" />
                  <span>
                    {new Date(sermon.sermonDate).toLocaleDateString()}
                  </span>
                </div>

                <div className="mt-8 border-t pt-6">
                  <Link
                    to={`/sermons/${sermon._id}`}
                    className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-3 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1"
                  >
                    <PlayCircle size={20} />
                    View Sermon
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
            {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-20 rounded-[32px] bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-700 px-8 py-16 text-center text-white shadow-2xl"
      >
        <h2 className="text-4xl font-bold">
          Never Miss a Message
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
          Browse our complete sermon library filled with powerful teachings,
          worship services, Bible studies and life-transforming messages to
          strengthen your walk with Christ.
        </p>

        <Link
          to="/sermons"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
        >
          View All Sermons
          <ArrowRight size={20} />
        </Link>
      </motion.div>
    </div>
  </section>
);
};

export default RecentLiveSermons;