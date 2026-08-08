import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  Images,
  HeartHandshake,
  Mail,
  HandCoins,
} from "lucide-react";
import toast from "react-hot-toast";

import { getRecentActivities } from "../../services/dashboard.service";
import type { Activity } from "../../services/dashboard.service";

const iconMap = {
  sermon: {
    icon: BookOpen,
    color: "bg-blue-100 text-blue-700",
  },
  event: {
    icon: CalendarDays,
    color: "bg-green-100 text-green-700",
  },
  gallery: {
    icon: Images,
    color: "bg-purple-100 text-purple-700",
  },
  prayer: {
    icon: HeartHandshake,
    color: "bg-pink-100 text-pink-700",
  },
  contact: {
    icon: Mail,
    color: "bg-orange-100 text-orange-700",
  },
  donation: {
    icon: HandCoins,
    color: "bg-emerald-100 text-emerald-700",
  },
};

const RecentActivity = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const data = await getRecentActivities();
        setActivities(data);
      } catch (error) {
        console.error("Failed to load activities:", error);
        toast.error("Failed to load recent activities.");
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        Loading activities...
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-slate-900">Recent Activity</h2>

      <p className="mt-1 text-slate-500">
        Everything happening across the website.
      </p>

      <div className="mt-8 space-y-6">
        {activities.length > 0 ? (
          activities.map((activity, index) => {
            const config =
              iconMap[activity.type as keyof typeof iconMap] || iconMap.contact;

            const Icon = config.icon;

            return (
              <div key={index} className="relative flex gap-5">
                {index !== activities.length - 1 && (
                  <div className="absolute left-6 top-14 h-full w-0.5 bg-slate-200" />
                )}

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${config.color}`}
                >
                  <Icon size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">
                    {activity.title}
                  </h3>

                  <p className="mt-1 text-slate-500">{activity.description}</p>

                  <span className="mt-2 inline-block text-sm text-slate-400">
                    {new Date(activity.time).toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-10 text-center text-slate-500">
            No recent activity found.
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default RecentActivity;
