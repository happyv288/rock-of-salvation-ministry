import { useEffect, useState } from "react";
import { Bell, Search, ChevronDown } from "lucide-react";

import { adminPastor } from "../data/adminPastor";
import { getUnreadCount } from "../../services/notification.service";
import NotificationDropdown from "../components/NotificationDropdown";

const DashboardHeader = () => {
  const [count, setCount] = useState(0);
  const [openNotifications, setOpenNotifications] = useState(false);

  const today = new Date();

  const date = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hour = today.getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";

  const loadCount = async () => {
    try {
      const data = await getUnreadCount();

      setCount(data.count);
    } catch (error) {
      console.error("Failed to load notification count:", error);
    }
  };

  useEffect(() => {
    loadCount();

    // Refresh every 30 seconds
    const interval = setInterval(loadCount, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      {/* Left */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
          Dashboard
        </p>

        <h1 className="mt-2 text-4xl font-bold text-slate-900">
          {greeting}, Administrator 👋
        </h1>

        <p className="mt-2 text-slate-500">{date}</p>
      </div>

      {/* Right */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            placeholder="Search..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-700 sm:w-72"
          />
        </div>

        {/* Notification */}
        <div className="relative">
          <button
            onClick={() => setOpenNotifications(!openNotifications)}
            className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 transition hover:bg-slate-100"
          >
            <Bell size={20} />

            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>

          <NotificationDropdown
            open={openNotifications}
            onClose={() => setOpenNotifications(false)}
            refreshCount={loadCount}
          />
        </div>

        {/* Admin */}
        <button className="flex items-center gap-3 rounded-xl border border-slate-200 p-6 transition hover:bg-slate-100">
          <img
            src={adminPastor.image}
            alt={adminPastor.name}
            className="h-12 w-12 rounded-full object-cover"
          />

          <div className="hidden text-left sm:block">
            <h3 className="font-semibold text-slate-900">{adminPastor.name}</h3>

            <p className="text-sm text-slate-500">Administrator</p>
          </div>

          <ChevronDown size={18} />
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
