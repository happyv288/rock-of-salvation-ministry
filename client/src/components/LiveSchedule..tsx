import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  MapPin,
  Wifi,
  Music2,
  Sparkles,
} from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import { useSettings } from "../context/SettingsContext";

const LiveSchedule = () => {
  const { settings } = useSettings();

  const services = [
    {
      day: "Sunday",
      title: "Sunday Worship Service",
      time: "7:00 AM - 11:00 AM",
      location: "Church Auditorium",
      stream: true,
      facebook: true,
      tiktok: false,
      highlight: true,
    },
    {
      day: "Monday",
      title: "Morning Prayer",
      time: "7:00 AM",
      location: "Facebook Live",
      stream: true,
      facebook: true,
      tiktok: false,
      highlight: false,
    },
    {
      day: "Wednesday",
      title: "Divine Encounter",
      time: "8:00 AM - 11:00 AM",
      location: "Church Auditorium",
      stream: false,
      facebook: false,
      tiktok: false,
      highlight: false,
    },
    {
      day: "Thursday",
      title: "Bible Study",
      time: "6:00 PM",
      location: "Church Auditorium",
      stream: false,
      facebook: false,
      tiktok: false,
      highlight: false,
    },
    {
      day: "Friday",
      title: "Prophetic Prayer Meeting",
      time: "8:00 PM",
      location: "TikTok Live",
      stream: true,
      facebook: false,
      tiktok: true,
      highlight: false,
    },
    {
      day: "Last Friday",
      title: "Victory Night",
      time: "11:00 PM - 5:00 AM",
      location: "Church Auditorium",
      stream: false,
      facebook: false,
      tiktok: false,
      highlight: true,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-24">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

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
            Weekly Worship Schedule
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
              key={service.day}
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
              <div className="flex items-center justify-between">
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
                    <Wifi size={14} />
                    LIVE
                  </div>
                )}
              </div>

              <h3 className="mt-6 text-2xl font-bold">{service.title}</h3>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Clock
                    size={20}
                    className={
                      service.highlight ? "text-white" : "text-blue-300"
                    }
                  />
                  <span>{service.time}</span>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin
                    size={20}
                    className={
                      service.highlight ? "text-white" : "text-blue-300"
                    }
                  />
                  <span>{service.location}</span>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays
                    size={20}
                    className={
                      service.highlight ? "text-white" : "text-blue-300"
                    }
                  />
                  <span>{settings?.churchName}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {service.facebook && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white">
                    <FaFacebookF size={16} />
                    Facebook Live
                  </span>
                )}

                {service.tiktok && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white">
                    <Music2 size={16} />
                    TikTok Live
                  </span>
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

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <a
              href={settings?.facebook || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
            >
              Watch on Facebook
            </a>

            <a
              href={settings?.tiktok || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white px-8 py-4 font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-700"
            >
              Watch on TikTok
            </a>
          </div>

          <div className="mt-10 border-t border-white/20 pt-8">
            <p className="text-base text-blue-100">📍 {settings?.churchName}</p>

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
