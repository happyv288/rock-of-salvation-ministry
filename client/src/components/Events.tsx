import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock3, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import PageTransition from "../components/PageTransition";
import { getEvents, type Event } from "../services/event.service";

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  
  

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await getEvents();
        

        console.log("Events returned:", data);

        setEvents(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch events:", error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  if (loading) {
    return (
      <PageTransition>
        <section className="py-24 text-center">
          <h2 className="text-2xl font-semibold text-slate-700">
            Loading events...
          </h2>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}

          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
              Upcoming Events
            </span>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Be Part of What's Happening
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
              Stay connected with our upcoming services, conferences,
              outreach programs and special events.
            </p>
          </div>

          {/* Empty State */}

          {events.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center">
              <h3 className="text-2xl font-bold text-slate-700">
                No Upcoming Events
              </h3>

              <p className="mt-3 text-slate-500">
                Please check back again soon.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {events.map((event, index) => {
                const date = new Date(event.eventDate);

                return (
                  <Link
                    key={event._id}
                    to={`/events/${event._id}`}
                    className="block"
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      whileHover={{
                        y: -6,
                        scale: 1.01,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.08,
                      }}
                      className="flex cursor-pointer flex-col gap-8 rounded-3xl bg-slate-50 p-8 shadow-lg transition-all duration-300 hover:shadow-2xl lg:flex-row"
                    >
                      {/* Date */}

                      <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl bg-blue-700 text-white">
                        <span className="text-4xl font-bold">
                          {date.getDate()}
                        </span>

                        <span className="mt-1 uppercase tracking-widest">
                          {date.toLocaleString("default", {
                            month: "short",
                          })}
                        </span>
                      </div>

                      {/* Details */}

                      <div className="flex-1">
                        <h3 className="text-3xl font-bold text-slate-900">
                          {event.title}
                        </h3>

                        <div className="mt-5 flex flex-wrap gap-6 text-slate-600">
                          <div className="flex items-center gap-2">
                            <Clock3 size={18} />
                            {event.eventTime}
                          </div>

                          <div className="flex items-center gap-2">
                            <MapPin size={18} />
                            {event.location}
                          </div>
                        </div>

                        <p className="mt-6 line-clamp-3 leading-7 text-slate-600">
                          {event.description}
                        </p>

                        <div className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700">
                          View Event Details
                          <ArrowRight size={18} />
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};

export default Events;