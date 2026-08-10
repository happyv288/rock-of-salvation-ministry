import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  CalendarDays,
  Heart,
} from "lucide-react";
import { motion } from "framer-motion";

import { getEvent, type Event } from "../services/event.service";
import SEO from "../components/SEO";

const EventDetails = () => {
  const { id } = useParams();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        if (!id) return;

        const data = await getEvent(id);

        setEvent(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg font-semibold">Loading event...</div>
      </div>
    );
  }

  if (!event) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-6">
        <div className="text-center">
          <CalendarDays className="mx-auto h-16 w-16 text-blue-700" />

          <h1 className="mt-6 text-4xl font-bold">Event Not Found</h1>

          <p className="mt-4 text-slate-600">This event could not be found.</p>

          <Link
            to="/events"
            className="mt-8 inline-flex rounded-xl bg-blue-700 px-6 py-3 text-white"
          >
            Back to Events
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <SEO
        title={event.title}
        description={event.description}
        url={`/events/${id ?? ""}`}
      />
      <main className="bg-slate-50">
        {/* Hero */}

        <section className="relative h-[70vh] overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto max-w-7xl px-6 text-white">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Link
                  to="/events"
                  className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2 backdrop-blur"
                >
                  <ArrowLeft size={18} />
                  Back to Events
                </Link>

                <h1 className="max-w-4xl text-5xl font-bold md:text-6xl">
                  {event.title}
                </h1>

                <p className="mt-6 max-w-3xl text-lg text-slate-200">
                  Join us as we gather in worship and experience God's presence.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Information */}

        <section className="-mt-16 relative z-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <Calendar className="mb-4 text-blue-700" size={32} />

              <h3 className="font-bold text-xl">Date</h3>

              <p className="mt-2 text-slate-600">
                {new Date(event.eventDate).toLocaleDateString()}
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <Clock className="mb-4 text-blue-700" size={32} />

              <h3 className="font-bold text-xl">Time</h3>

              <p className="mt-2 text-slate-600">{event.eventTime}</p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <MapPin className="mb-4 text-blue-700" size={32} />

              <h3 className="font-bold text-xl">Venue</h3>

              <p className="mt-2 text-slate-600">{event.location}</p>
            </div>
          </div>
        </section>

        {/* Description */}

        <section className="mx-auto max-w-5xl px-6 py-24">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
            About This Event
          </span>

          <h2 className="mt-4 text-4xl font-bold">Experience God's Presence</h2>

          <div className="mt-8 rounded-3xl bg-white p-10 shadow-lg">
            <p className="text-lg leading-9 text-slate-700">
              {event.description}
            </p>
          </div>
        </section>

        {/* CTA */}

        <section className="pb-24">
          <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-blue-700 to-sky-600 px-10 py-16 text-center text-white shadow-xl">
            <Heart className="mx-auto h-12 w-12" />

            <h2 className="mt-6 text-4xl font-bold">
              We Look Forward to Seeing You
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg text-blue-100">
              Bring your family and friends and experience God's love, powerful
              worship, biblical teaching and fellowship with us.
            </p>

            <Link
              to="/contact"
              className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default EventDetails;
