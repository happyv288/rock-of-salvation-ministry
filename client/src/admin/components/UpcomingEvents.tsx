import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { getEvents, type Event } from "../../services/event.service";

const UpcomingEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await getEvents();

        // newest first, show only first 3
        const upcoming = data
          .sort(
            (a, b) =>
              new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime(),
          )
          .slice(0, 3);

        setEvents(upcoming);
      } catch (error) {
        console.error("Failed to load events", error);
        toast.error("Failed to load upcoming events.");
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Upcoming Events</h2>

          <p className="mt-1 text-slate-500">
            Stay updated with scheduled church programs.
          </p>
        </div>

        <Link
          to="/admin/events"
          className="flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-24 animate-pulse rounded-2xl bg-slate-200"
            />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-8 text-center text-slate-500">
          No upcoming events found.
        </div>
      ) : (
        <div className="space-y-5">
          {events.map((event) => (
            <div
              key={event._id}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-slate-50"
            >
              <div className="flex h-16 w-16 flex-shrink-0 flex-col items-center justify-center rounded-2xl bg-blue-700 text-white">
                <CalendarDays size={22} />

                <span className="mt-1 text-xs font-semibold">
                  {new Date(event.eventDate).getDate()}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900">
                  {event.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {event.eventTime}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {event.location}
                  </div>
                </div>

                <p className="mt-3 text-sm font-medium text-blue-700">
                  {new Date(event.eventDate).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
};

export default UpcomingEvents;
