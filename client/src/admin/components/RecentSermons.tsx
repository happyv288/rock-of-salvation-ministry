import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { getSermons, type Sermon } from "../../services/sermon.service";
import toast from "react-hot-toast";

const RecentSermons = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const data = await getSermons();

        console.log("Fetched sermons:", data);
        console.log("Length:", data.length);

        setSermons(data);
      } catch (error) {
        console.error("Failed to fetch sermons:", error);
        toast.error("Failed to load recent sermons.");
      } finally {
        setLoading(false);
      }
    };

    fetchSermons();
  }, []);

  if (loading) {
    return (
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-3xl bg-white p-6 shadow-sm"
      >
        <h2 className="text-2xl font-bold">Recent Sermons</h2>

        <div className="mt-6 space-y-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-2xl bg-slate-100"
            />
          ))}
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recent Sermons</h2>

          <p className="mt-1 text-slate-500">Recently published sermons.</p>
        </div>

        <Link
          to="/admin/sermons"
          className="flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="space-y-4">
        {sermons.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            No sermons available.
          </div>
        ) : (
          sermons.map((sermon) => (
            <div
              key={sermon._id}
              className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:bg-slate-50"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <BookOpen size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    {sermon.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {sermon.speaker}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={16} />
                    {new Date(sermon.sermonDate).toLocaleDateString()}
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    sermon.featured
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {sermon.featured ? "Featured" : "Published"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </motion.section>
  );
};

export default RecentSermons;
