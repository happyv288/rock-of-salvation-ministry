import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  CalendarDays,
} from "lucide-react";
import { motion } from "framer-motion";

import { getEvents, type Event } from "../services/event.service";
import SEO from "../components/SEO";

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await getEvents();

        if (Array.isArray(data)) {
          setEvents(data);
        } else {
          setEvents([]);
        }
      } catch (error) {
        console.error(error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  if (loading) {
    return (
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <div className="mx-auto mb-4 h-8 w-60 animate-pulse rounded bg-slate-200" />
            <div className="mx-auto h-5 w-96 animate-pulse rounded bg-slate-200" />
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-3xl bg-white shadow-lg"
              >
                <div className="h-60 animate-pulse bg-slate-200" />

                <div className="space-y-4 p-6">
                  <div className="h-6 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                  <div className="h-12 animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEO
        title="Events "
        description="Explore upcoming and weekly events at Rock of Salvation Worldwide Ministry, including worship services, prayer meetings, youth programs, and special events."
        url="/events"
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* Header */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-14 text-center"
          >
            <CalendarDays className="mx-auto h-14 w-14 text-blue-700" />

            <h2 className="mt-5 text-5xl font-bold text-slate-900">
              Upcoming Events
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Be part of our worship services, conferences, outreaches,
              seminars, and special church programs.
            </p>
          </motion.div>

          {events.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-3xl border border-dashed border-slate-300 bg-white py-24 text-center shadow-sm"
            >
              <CalendarDays className="mx-auto mb-6 h-20 w-20 text-slate-300" />

              <h3 className="text-3xl font-bold text-slate-700">
                No Upcoming Events
              </h3>

              <p className="mt-4 text-slate-500">
                Please check back soon for our latest church events.
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event, index) => {
                const eventDate = new Date(event.eventDate);

                return (
                  <motion.div
                    key={event._id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    whileHover={{ y: -8 }}
                    className="overflow-hidden rounded-3xl bg-white shadow-lg transition hover:shadow-2xl"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={
                          event.image ||
                          "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1200"
                        }
                        alt={event.title}
                        className="h-64 w-full object-cover transition duration-500 hover:scale-110"
                      />

                      <div className="absolute left-5 top-5 rounded-2xl bg-blue-700 px-4 py-3 text-center text-white shadow-lg">
                        <p className="text-xs uppercase">
                          {eventDate.toLocaleString("default", {
                            month: "short",
                          })}
                        </p>

                        <p className="text-2xl font-bold">
                          {eventDate.getDate()}
                        </p>
                      </div>
                    </div>

                    <div className="p-7">
                      <h3 className="text-2xl font-bold text-slate-900">
                        {event.title}
                      </h3>

                      <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                        {event.description}
                      </p>

                      <div className="mt-6 space-y-3 border-t pt-5">
                        <div className="flex items-center gap-3 text-slate-600">
                          <Calendar className="text-blue-700" size={18} />

                          {eventDate.toLocaleDateString(undefined, {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </div>

                        <div className="flex items-center gap-3 text-slate-600">
                          <Clock className="text-blue-700" size={18} />

                          {event.eventTime}
                        </div>

                        <div className="flex items-center gap-3 text-slate-600">
                          <MapPin className="text-blue-700" size={18} />

                          {event.location}
                        </div>
                      </div>

                      <Link
                        to={`/events/${event._id}`}
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
                      >
                        Learn More
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Events;
