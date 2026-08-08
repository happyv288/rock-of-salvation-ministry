import { motion } from "framer-motion";
import {
  HeartHandshake,
  MessageCircle,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import { Link } from "react-router-dom";

const PrayerCTA = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 py-24 text-white lg:py-32">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [-30, 30, -30],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />

        <motion.div
          animate={{
            x: [20, -20, 20],
            y: [30, -30, 30],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-semibold backdrop-blur">
              <HeartHandshake size={18} />
              We're Here for You
            </span>

            <h2 className="mt-8 text-4xl font-bold leading-tight md:text-6xl">
              Need Someone to Pray With You?
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-blue-100">
              No matter what you're facing, you don't have to go through it
              alone. Our prayer team is ready to stand with you in faith,
              believing God for healing, restoration, breakthrough, peace and
              divine intervention.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <Link
                to="/prayer"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
              >
                <HeartHandshake size={20} />
                Request Prayer
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition duration-300 hover:bg-white hover:text-blue-700"
              >
                <MessageCircle size={20} />
                Contact Us
              </Link>
            </div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
          >
            <h3 className="text-3xl font-bold">Prayer Changes Everything</h3>

            <p className="mt-6 leading-8 text-blue-100">
              Our pastors and prayer partners are committed to praying with you.
              Every prayer request is treated with care and confidentiality.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl bg-white/10 p-5">
                <HeartHandshake className="mt-1 text-cyan-300" />

                <div>
                  <h4 className="font-semibold">Confidential Prayer</h4>

                  <p className="mt-1 text-sm text-blue-100">
                    Your requests are handled privately by our prayer team.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white/10 p-5">
                <PhoneCall className="mt-1 text-cyan-300" />

                <div>
                  <h4 className="font-semibold">Pastoral Support</h4>

                  <p className="mt-1 text-sm text-blue-100">
                    If needed, a pastor can reach out to encourage and pray with
                    you personally.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white/10 p-5">
                <MessageCircle className="mt-1 text-cyan-300" />

                <div>
                  <h4 className="font-semibold">Quick Response</h4>

                  <p className="mt-1 text-sm text-blue-100">
                    We aim to respond to every prayer request as soon as
                    possible.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/prayer"
              className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white py-4 font-semibold text-blue-700 transition duration-300 hover:bg-slate-100"
            >
              Submit Your Prayer Request
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PrayerCTA;
