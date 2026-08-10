import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Info,
  Users,
  BookOpen,
  CalendarDays,
  Radio,
  HeartHandshake,
  Images,
  HandHeart,
  Mail,
  UserRound,
  ChevronDown,
  Building2,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";

import { useSettings } from "../context/SettingsContext";
import type { ElementType } from "react";

type NavItem = {
  to: string;
  label: string;
  icon: ElementType;
  live?: boolean;
};
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent page from scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  const mainLinks: NavItem[] = [
    {
      to: "/",
      label: "Home",
      icon: Home,
    },
    {
      to: "/about",
      label: "About",
      icon: Info,
    },
   
    {
      to: "/ministries",
      label: "Ministries",
      icon: Users,
    },
    {
      to: "/sermons",
      label: "Sermons",
      icon: BookOpen,
    },
    {
      to: "/events",
      label: "Events",
      icon: CalendarDays,
    },
  ];

  const moreLinks = [
    {
      to: "/programs",
      label: "Programs",
      icon: BookOpen,
    },
    {
      to: "/branches",
      label: "Branches",
      icon: Building2,
    },
    {
      to: "/live",
      label: "Live",
      icon: Radio,
      live: true,
    },
    {
      to: "/give",
      label: "Give",
      icon: HeartHandshake,
    },
    {
      to: "/gallery",
      label: "Gallery",
      icon: Images,
    },
    {
      to: "/prayer",
      label: "Prayer Request",
      icon: HandHeart,
    },
    {
      to: "/contact",
      label: "Contact",
      icon: Mail,
    },
    {
      to: "/pastor",
      label: "Our Pastor",
      icon: UserRound,
    },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/95 shadow-lg backdrop-blur-xl"
          : "bg-white shadow-sm"
      }`}
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mx-auto flex h-20 max-w-[1700px] items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-10">
        {/* LOGO */}

        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex flex-shrink-0 items-center gap-3 sm:gap-4"
        >
          {settings?.logo ? (
            <div className="h-12 w-12 overflow-hidden rounded-full border border-slate-200 bg-white shadow-md sm:h-16 sm:w-16">
              <img
                src={settings.logo}
                alt="Rock of Salvation Worldwide Ministry"
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white shadow-md sm:h-16 sm:w-16 sm:text-2xl">
              RS
            </div>
          )}

          {/* Church name */}
          <div className="hidden sm:block">
            <h1 className="max-w-[320px] text-lg font-extrabold leading-tight text-slate-900 sm:text-xl">
              {settings?.churchName || "Rock of Salvation Worldwide Ministry"}
            </h1>

            {/* Removed the repeated "Worldwide Ministry" subtitle */}
          </div>
        </Link>

        {/* =====================================================
            DESKTOP NAVIGATION
        ====================================================== */}

        <nav className="hidden flex-1 items-center justify-center lg:flex">
          <div className="flex items-center gap-2">
            {mainLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                    }`
                  }
                >
                  <Icon size={17} />
                  {item.label}
                </NavLink>
              );
            })}

            {/* MORE DROPDOWN */}

            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                className="flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-700"
              >
                More
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl"
                  >
                    {moreLinks.map((item) => {
                      const Icon = item.icon;

                      return (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className={({ isActive }) =>
                            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                              isActive
                                ? "bg-blue-50 text-blue-700"
                                : "text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                            }`
                          }
                        >
                          {item.live ? (
                            <span className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-sm" />
                          ) : (
                            <Icon size={18} />
                          )}

                          {item.label}
                        </NavLink>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </nav>

        {/* =====================================================
            DESKTOP SOCIAL ICONS
        ====================================================== */}

        <div className="hidden items-center gap-1 lg:flex">
          <a
            href={settings?.facebook || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="rounded-full p-2.5 text-slate-500 transition hover:bg-blue-50 hover:text-blue-700"
          >
            <FaFacebookF size={17} />
          </a>

          <a
            href={settings?.instagram || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="rounded-full p-2.5 text-slate-500 transition hover:bg-pink-50 hover:text-pink-600"
          >
            <FaInstagram size={17} />
          </a>

          <a
            href={settings?.tiktok || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="rounded-full p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-black"
          >
            <FaTiktok size={17} />
          </a>

          <a
            href={settings?.youtube || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="rounded-full p-2.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <FaYoutube size={17} />
          </a>
        </div>

        {/* =====================================================
            MOBILE MENU BUTTON
        ====================================================== */}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-800 transition hover:bg-slate-100 lg:hidden"
        >
          {isOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* =====================================================
          MOBILE MENU
      ====================================================== */}

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background overlay */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 top-20 z-40 bg-slate-900/30 backdrop-blur-sm lg:hidden"
            />

            {/* Mobile drawer */}

            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="fixed right-0 top-20 z-50 flex h-[calc(100vh-5rem)] w-full max-w-sm flex-col overflow-hidden bg-white shadow-2xl sm:top-24 sm:h-[calc(100vh-6rem)] lg:hidden"
            >
              {/* Menu header */}

              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-700">
                    Navigation
                  </p>

                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    Explore Our Church
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeMobileMenu}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                >
                  <X size={21} />
                </button>
              </div>

              {/* Scrollable navigation */}

              <nav className="flex-1 overflow-y-auto px-4 py-5">
                <div className="space-y-1">
                  {[...mainLinks, ...moreLinks].map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === "/"}
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          `group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all duration-200 ${
                            isActive
                              ? "bg-blue-50 text-blue-700 shadow-sm"
                              : "text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {/* Icon container */}

                            <div
                              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition ${
                                isActive
                                  ? "bg-blue-600 text-white shadow-md"
                                  : "bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700"
                              }`}
                            >
                              {item.live ? (
                                <span className="relative flex h-4 w-4 items-center justify-center">
                                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-red-400 opacity-40" />
                                  <span className="relative h-2.5 w-2.5 rounded-full bg-red-500" />
                                </span>
                              ) : (
                                <Icon size={19} />
                              )}
                            </div>

                            <span className="flex-1 text-[15px] font-semibold">
                              {item.label}
                            </span>

                            {item.live && (
                              <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-red-600">
                                Live
                              </span>
                            )}
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </nav>

              {/* Bottom prayer CTA */}

              <div className="border-t border-slate-100 bg-white p-5">
                <NavLink
                  to="/prayer"
                  onClick={closeMobileMenu}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 active:scale-[0.98]"
                >
                  <HandHeart size={21} />
                  Prayer Request
                </NavLink>

                {/* Socials */}

                <div className="mt-5 flex justify-center gap-3">
                  <a
                    href={settings?.facebook || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                  >
                    <FaFacebookF size={15} />
                  </a>

                  <a
                    href={settings?.instagram || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-pink-50 hover:text-pink-600"
                  >
                    <FaInstagram size={15} />
                  </a>

                  <a
                    href={settings?.tiktok || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-black"
                  >
                    <FaTiktok size={15} />
                  </a>

                  <a
                    href={settings?.youtube || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <FaYoutube size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
