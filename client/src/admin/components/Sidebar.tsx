import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  Images,
  Users,
  HeartHandshake,
  Mail,
  Settings,
  LogOut,
  UserRound,
  HandCoins,
  MessageSquareQuote,
  Building2,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { name: "Sermons", icon: BookOpen, path: "/admin/sermons" },
  { name: "Events", icon: CalendarDays, path: "/admin/events" },
  { name: "Gallery", icon: Images, path: "/admin/gallery" },
  { name: "Ministries", icon: Users, path: "/admin/ministries" },
  {
    name: "Testimonies",
    path: "/admin/testimonies",
    icon: MessageSquareQuote,
  },
  {
    name: "Pastor",
    icon: UserRound,
    path: "/admin/pastor",
  },
  {
    name: "Prayer Requests",
    icon: HeartHandshake,
    path: "/admin/prayer-requests",
  },
  { name: "Contacts", icon: Mail, path: "/admin/contacts" },
  {
    name: "Giving",
    icon: HandCoins,
    path: "/admin/giving",
  },
  {
    name: "Next Service",
    icon: CalendarDays,
    path: "/admin/next-service",
  },

  {
    name: "Branches",
    path: "/admin/branches",
    icon: Building2,
  },
  { name: "Settings", icon: Settings, path: "/admin/settings" },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/admin/login", { replace: true });
  };

  return (
    <aside className="flex min-h-screen w-80 flex-col bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-6">
        <h1 className="text-2xl font-bold">Church Admin</h1>
      </div>

      <nav className="flex-1 p-4">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isActive ? "bg-blue-700" : "hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-700 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-4 py-3 font-medium transition hover:bg-red-700"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
