import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  MapPin,
  ArrowRight,
  Sparkles,
  Church,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    day: "Sunday",
    title: "Celebrating Jesus",
    time: "7:00 AM - 11:00 AM",
    location: "Main Auditorium",
    highlight: true,
  },
  {
    day: "Wednesday",
    title: "Divine Encounter",
    time: "8:00 AM - 11:00 AM",
    location: "Church Auditorium",
    highlight: true,
  },
  {
    day: "Thursday",
    title: "Bible Study",
    time: "6:00 PM - 8:00 PM",
    location: "Church Auditorium",
    highlight: false,
  },
  {
    day: "Friday",
    title: "Counseling & Prayer",
    time: "7:00 AM - 12:00 PM",
    location: "Church Auditorium",
    highlight: false,
  },
];

const ServiceSchedule = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 py-28">
      {/* Decorations */}

      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-100 blur-3xl opacity-60" />

      <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-sky-100 blur-3xl opacity-60" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3">
            <CalendarDays className="text-blue-700" />

            <span className="font-semibold uppercase tracking-[0.3em] text-blue-700">
              Weekly Services
            </span>
          </div>

          <h2 className="mt-8 text-5xl font-black text-slate-900">
            Worship With Us Every Week
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-600">
            Join us throughout the week as we worship God, study His Word, pray
            together, and grow in faith. There is always a place for you in our
            church family.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.12,
              }}
              whileHover={{
                y: -12,
              }}
              className={`relative overflow-hidden rounded-[30px] border p-8 shadow-xl transition-all ${
                service.highlight
                  ? "border-transparent bg-gradient-to-br from-blue-700 via-blue-800 to-sky-700 text-white"
                  : "border-slate-200 bg-white"
              }`}
            >
              {service.highlight && (
                <>
                  <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase backdrop-blur">
                    <Sparkles size={14} />
                    Most Popular
                  </div>

                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                </>
              )}

              <div
                className={`inline-flex rounded-full px-5 py-2 text-sm font-bold ${
                  service.highlight
                    ? "bg-white/20"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {service.day}
              </div>

              <h3 className="mt-8 text-3xl font-bold">{service.title}</h3>

              <div className="mt-8 space-y-6">
                <div className="flex items-center gap-4">
                  <Clock
                    className={
                      service.highlight ? "text-white" : "text-blue-700"
                    }
                  />

                  <span className="text-lg">{service.time}</span>
                </div>

                <div className="flex items-center gap-4">
                  <MapPin
                    className={
                      service.highlight ? "text-white" : "text-blue-700"
                    }
                  />

                  <span>{service.location}</span>
                </div>
              </div>

              {service.highlight && (
                <div className="mt-8 rounded-2xl bg-white/10 p-5 backdrop-blur">
                  <div className="flex items-start gap-3">
                    <Church className="mt-1" />

                    <p className="leading-7 text-blue-100">
                      Join our main worship service where lives are transformed
                      through heartfelt worship, fervent prayer, and the
                      life-changing Word of God.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Invitation */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-24 overflow-hidden rounded-[36px] bg-gradient-to-r from-blue-700 via-blue-800 to-sky-700 p-14 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl font-black">We Can't Wait to Welcome You</h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-blue-100">
            Whether you're visiting for the first time or returning home, you'll
            find a loving church family ready to worship, pray, and grow with
            you. Come expecting an encounter with God.
          </p>

          <Link
            to="/events"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-10 py-4 text-lg font-bold text-blue-700 transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
          >
            View Upcoming Events
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceSchedule;
