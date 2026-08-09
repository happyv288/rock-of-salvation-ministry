import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HeartHandshake, Clock, Circle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { getRecentPrayers } from "../../services/prayer.service";

type PrayerRequest = {
  _id: string;
  name: string;
  subject?: string;
  status?: "New" | "Pending" | "Replied";
  createdAt: string;
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case "New":
      return "bg-blue-100 text-blue-700";

    case "Pending":
      return "bg-yellow-100 text-yellow-700";

    case "Replied":
      return "bg-green-100 text-green-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
};

const RecentPrayerRequests = () => {
  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPrayers = async () => {
      try {
        const data = await getRecentPrayers();

        setPrayerRequests(
          data.map((prayer) => ({
            _id: prayer._id ?? "",
            name: prayer.name ?? "Anonymous",
            subject: "Prayer Request",
            status: prayer.status as "New" | "Pending" | "Replied",
            createdAt: prayer.createdAt ?? "",
          })),
        );
      } catch (error) {
        console.error("Failed to load prayer requests:", error);

        toast.error("Failed to load recent prayer requests.");
      } finally {
        setLoading(false);
      }
    };

    loadPrayers();
  }, []);

  if (loading) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-center py-10">
          <p className="text-sm text-slate-500">Loading prayer requests...</p>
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
          <h2 className="text-xl font-bold text-slate-900">
            Recent Prayer Requests
          </h2>

          <p className="mt-1 text-slate-500">
            Latest requests received from visitors.
          </p>
        </div>

        <Link
          to="/admin/prayer-requests"
          className="flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Prayer List */}
      <div className="space-y-4">
        {prayerRequests.length > 0 ? (
          prayerRequests.map((request) => (
            <div
              key={request._id}
              className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:bg-slate-50"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pink-100 text-pink-700">
                    <HeartHandshake size={22} />
                  </div>

                  {/* Details */}
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {request.subject || "Prayer Request"}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {request.name}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                      <Clock size={15} />

                      {new Date(request.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Status */}
                <span
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    request.status || "New",
                  )}`}
                >
                  <Circle size={8} fill="currentColor" />

                  {request.status || "New"}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed p-8 text-center text-slate-500">
            No prayer requests yet.
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default RecentPrayerRequests;
