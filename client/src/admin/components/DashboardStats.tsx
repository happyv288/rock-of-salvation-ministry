import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  Images,
  Users,
  HeartHandshake,
  Mail,
  HandCoins,
} from "lucide-react";

import { getDashboardStats } from "../../services/dashboard.service";
import { getGivingMethods } from "../../services/giving.service";

type DashboardStatsType = {
  sermons?: number;
  events?: number;
  gallery?: number;
  ministries?: number;
  prayers?: number;
  contacts?: number;
};

const DashboardStats = () => {
  const [statsData, setStatsData] = useState<DashboardStatsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethods, setPaymentMethods] = useState(0);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getDashboardStats();
        setStatsData(data);

        const methods = await getGivingMethods();
        setPaymentMethods(methods.length);
      } catch (error) {
        console.error("Failed to load dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  const stats = [
    {
      title: "Sermons",
      value: statsData?.sermons ?? 0,
      subtitle: "Total Sermons",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-700",
      link: "/admin/sermons",
    },
    {
      title: "Events",
      value: statsData?.events ?? 0,
      subtitle: "Total Events",
      icon: CalendarDays,
      color: "bg-green-100 text-green-700",
      link: "/admin/events",
    },
    {
      title: "Gallery",
      value: statsData?.gallery ?? 0,
      subtitle: "Total Images",
      icon: Images,
      color: "bg-purple-100 text-purple-700",
      link: "/admin/gallery",
    },
    {
      title: "Ministries",
      value: statsData?.ministries ?? 0,
      subtitle: "Active Ministries",
      icon: Users,
      color: "bg-orange-100 text-orange-700",
      link: "/admin/ministries",
    },
    {
      title: "Prayer Requests",
      value: statsData?.prayers ?? 0,
      subtitle: "Prayer Requests",
      icon: HeartHandshake,
      color: "bg-pink-100 text-pink-700",
      link: "/admin/prayer-requests",
    },
    {
      title: "Contacts",
      value: statsData?.contacts ?? 0,
      subtitle: "Contact Messages",
      icon: Mail,
      color: "bg-cyan-100 text-cyan-700",
      link: "/admin/contacts",
    },
    {
      title: "Giving",
      value: paymentMethods,
      subtitle: "Payment Methods",
      icon: HandCoins,
      color: "bg-emerald-100 text-emerald-700",
      link: "/admin/giving",
    },
  ];

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[...Array(7)].map((_, index) => (
          <div
            key={index}
            className="h-44 animate-pulse rounded-3xl bg-slate-200"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <Link key={item.title} to={item.link}>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="cursor-pointer rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>

                  <h2 className="mt-2 text-4xl font-bold text-slate-900">
                    {item.value}
                  </h2>

                  <p className="mt-2 text-sm font-medium text-green-600">
                    {item.subtitle}
                  </p>
                </div>

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon size={28} />
                </div>
              </div>
            </motion.div>
          </Link>
        );
      })}
    </div>
  );
};

export default DashboardStats;
