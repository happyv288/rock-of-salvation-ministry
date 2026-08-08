import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  Images,
  Users,
  UserRound,
  Settings,
  HandCoins,
} from "lucide-react";
import { Link } from "react-router-dom";

const actions = [
  {
    title: "Add Sermon",
    description: "Create a new sermon",
    icon: BookOpen,
    path: "/admin/sermons",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Create Event",
    description: "Schedule an upcoming event",
    icon: CalendarDays,
    path: "/admin/events",
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Upload Gallery",
    description: "Add church photos",
    icon: Images,
    path: "/admin/gallery",
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Add Ministry",
    description: "Manage ministries",
    icon: Users,
    path: "/admin/ministries",
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Pastor Profile",
    description: "Update pastor information",
    icon: UserRound,
    path: "/admin/pastor",
    color: "bg-pink-100 text-pink-700",
  },
  {
    title: "Settings",
    description: "Configure website",
    icon: Settings,
    path: "/admin/settings",
    color: "bg-slate-100 text-slate-700",
  },
  {
    title: "Manage Giving",
    description: "Bank accounts & payment methods",
    icon: HandCoins,
    to: "/admin/giving",
    color: "bg-emerald-500",
  },
];

const QuickActions = () => {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Quick Actions</h2>

          <p className="mt-1 text-slate-500">
            Access the most common administrative tasks.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action, index) => {
          const Icon = action.icon;

          return (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -5,
                scale: 1.02,
              }}
            >
              <Link
                to={action.path || "/admin"}
                className="flex h-full items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:shadow-lg"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${action.color}`}
                >
                  <Icon size={28} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">{action.title}</h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {action.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;
