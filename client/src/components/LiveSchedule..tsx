import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  MapPin,
  Wifi,
  Music2,
  Sparkles,
} from "lucide-react";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { useSettings } from "../context/SettingsContext";

type Service = {
  day: string;
  title: string;
  time: string;
  location: string;
  stream: boolean;
  facebook: boolean;
  youtube: boolean;
  tiktok: boolean;
  highlight: boolean;
};

const LiveSchedule = () => {
  const { settings } = useSettings();

  /*
   * All service times now come from the Admin Settings.
   */
  const services: Service[] = [
    {
      day: "Sunday",
      title: "Sunday Worship Service",
      time: settings?.sundayService || "7:00 AM - 11:00 AM",
      location: "Church Auditorium",
      stream: true,
      facebook: Boolean(settings?.facebook),
      youtube: Boolean(settings?.youtube),
      tiktok: false,
      highlight: true,
    },

    {
      day: "Monday",
      title: "Morning Prayer",
      time: settings?.mondayService || "7:00 AM",
      location: "Facebook Live",
      stream: true,
      facebook: Boolean(settings?.facebook),
      youtube: false,
      tiktok: false,
      highlight: false,
    },

    {
      day: "Wednesday",
      title: "Divine Encounter",
      time: settings?.wednesdayService || "8:00 AM - 11:00 AM",
      location: "Church Auditorium",
      stream: false,
      facebook: false,
      youtube: false,
      tiktok: false,
      highlight: false,
    },

    {
      day: "Thursday",
      title: "Bible Study",
      time: settings?.thursdayService || "6:00 PM",
      location: "Church Auditorium",
      stream: false,
      facebook: false,
      youtube: false,
      tiktok: false,
      highlight: false,
    },

    {
      day: "Friday",
      title: "Prophetic Prayer Meeting",
      time: settings?.fridayService || "8:00 PM",
      location: "TikTok Live",
      stream: true,
      facebook: false,
      youtube: false,
      tiktok: Boolean(settings?.tiktok),
      highlight: false,
    },

    {
      day: "Last Friday",
      title: "Victory Night",
      time: settings?.victoryNight || "11:00 PM - 5:00 AM",
      location: "Church Auditorium",
      stream: false,
      facebook: false,
      youtube: false,
      tiktok: false,
      highlight: true,
    },
  ];

  /*
   * Share the schedule.
   */
  const handleShare = async () => {
    const shareData = {
      title: settings?.churchName || "Rock of Salvation Worldwide Ministry",

      text: `Join us for worship at ${
        settings?.churchName || "Rock of Salvation Worldwide Ministry"
      }. Check out our weekly worship schedule.`,

      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(
          `${shareData.text}\n${shareData.url}`,
        );

        alert("Schedule link copied to clipboard!");
      }
    } catch (error) {
      // User cancelled the share dialog.
      console.log("Share cancelled:", error);
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl" />

        <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-indigo-700/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-5 py-2 text-blue-200">
            <Sparkles size={18} />

            <span>Weekly Worship Schedule</span>
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-6xl">
            Worship With Us
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Join us for powerful worship services, Bible study, prayer meetings
            and live broadcasts throughout the week.
          </p>
        </motion.div>

        {/* Schedule Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={`${service.day}-${service.title}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`rounded-3xl border p-8 transition duration-300 ${
                service.highlight
                  ? "border-blue-400 bg-gradient-to-br from-blue-700 to-indigo-800 text-white shadow-2xl"
                  : "border-white/10 bg-white/10 text-white backdrop-blur-xl"
              }`}
            >
              {/* Day + Live Status */}
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider ${
                    service.highlight
                      ? "bg-white text-blue-700"
                      : "bg-blue-600/20 text-blue-200"
                  }`}
                >
                  {service.day}
                </span>

                {service.stream && (
                  <div className="flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    <Wifi size={14} />
                    LIVE
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-2xl font-bold">{service.title}</h3>

              {/* Details */}
              <div className="mt-6 space-y-4">
                {/* Time */}
                <div className="flex items-start gap-3">
                  <Clock
                    size={20}
                    className={
                      service.highlight
                        ? "mt-0.5 text-white"
                        : "mt-0.5 text-blue-300"
                    }
                  />

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide opacity-60">
                      Time
                    </p>

                    <span>{service.time}</span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className={
                      service.highlight
                        ? "mt-0.5 text-white"
                        : "mt-0.5 text-blue-300"
                    }
                  />

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide opacity-60">
                      Location
                    </p>

                    <span>{service.location}</span>
                  </div>
                </div>

                {/* Church */}
                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={20}
                    className={
                      service.highlight
                        ? "mt-0.5 text-white"
                        : "mt-0.5 text-blue-300"
                    }
                  />

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide opacity-60">
                      Church
                    </p>

                    <span>
                      {settings?.churchName ||
                        "Rock of Salvation Worldwide Ministry"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Platforms */}
              <div className="mt-8 flex flex-wrap gap-3">
                {service.facebook && (
                  <a
                    href={settings?.facebook || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
                  >
                    <FaFacebook size={16} />
                    Facebook Live
                  </a>
                )}

                {service.youtube && (
                  <a
                    href={settings?.youtube || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500"
                  >
                    <FaYoutube size={16} />
                    YouTube
                  </a>
                )}

                {service.tiktok && (
                  <a
                    href={settings?.tiktok || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    <Music2 size={16} />
                    TikTok Live
                  </a>
                )}

                {!service.stream && (
                  <span className="rounded-full bg-white/20 px-4 py-2 text-sm">
                    Physical Service
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-20 overflow-hidden rounded-[36px] bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-700 p-10 text-center shadow-2xl lg:p-16"
        >
          <h2 className="text-4xl font-black text-white md:text-5xl">
            Worship With Us This Week
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Whether you join us in person or online, we look forward to
            worshipping with you. Experience powerful praise, life-changing
            teaching, heartfelt prayer, and genuine fellowship.
          </p>

          {/* Social Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            {settings?.facebook && (
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
              >
                <FaFacebook size={19} />
                Watch on Facebook
              </a>
            )}

            {settings?.youtube && (
              <a
                href={settings.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-red-500"
              >
                <FaYoutube size={19} />
                Watch on YouTube
              </a>
            )}

            {settings?.tiktok && (
              <a
                href={settings.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white px-8 py-4 font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-700"
              >
                <Music2 size={19} />
                Watch on TikTok
              </a>
            )}
          </div>

          {/* Share Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleShare}
              className="rounded-full border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-blue-700"
            >
              Share Our Schedule
            </button>
          </div>

          {/* Church */}
          <div className="mt-10 border-t border-white/20 pt-8">
            <p className="text-base text-blue-100">
              📍{" "}
              {settings?.churchName || "Rock of Salvation Worldwide Ministry"}
            </p>

            {settings?.address && (
              <p className="mt-2 text-sm text-blue-200">{settings.address}</p>
            )}

            <p className="mt-2 text-sm text-blue-200">
              Come expecting an encounter with God.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveSchedule;
