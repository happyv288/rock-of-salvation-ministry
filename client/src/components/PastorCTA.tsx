import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartHandshake,
  HandHeart,
  Users,
  Church,
} from "lucide-react";

const PastorCTA = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 py-28 text-white">
      {/* Background Decorations */}
      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />

      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Icon */}
          <div className="mx-auto mb-10 flex h-24 w-24 items-center justify-center rounded-full bg-white/10 shadow-2xl backdrop-blur-xl ring-1 ring-white/20">
            <HeartHandshake className="h-12 w-12 text-white" />
          </div>

          {/* Heading */}
          <span className="rounded-full bg-white/10 px-6 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-blue-200 backdrop-blur">
            Connect With Our Pastor
          </span>

          <h2 className="mx-auto mt-8 max-w-4xl text-5xl font-black leading-tight md:text-6xl">
            We Would Love to Walk This Journey of Faith With You
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-blue-100">
            Whether you need prayer, biblical counseling, spiritual guidance,
            or simply desire to know more about Jesus Christ, our pastor is
            always ready to stand with you in faith and help you grow in your
            relationship with God.
          </p>

          {/* Buttons */}
          <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-10 py-4 text-lg font-bold text-blue-700 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
            >
              Contact Pastor

              <ArrowRight className="transition group-hover:translate-x-1" />
            </Link>

            <Link
              to="/prayer"
              className="rounded-full border border-white/30 bg-white/10 px-10 py-4 text-lg font-semibold backdrop-blur transition duration-300 hover:bg-white hover:text-blue-800"
            >
              Request Prayer
            </Link>
          </div>

          {/* Cards */}
          <div className="mt-20 grid gap-8 md:grid-cols-3">
            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-xl backdrop-blur-xl"
            >
              <HandHeart className="mx-auto mb-5 h-12 w-12 text-blue-200" />

              <h3 className="text-2xl font-bold">
                Prayer Support
              </h3>

              <p className="mt-4 leading-8 text-blue-100">
                Whatever burden you are carrying, we are ready to pray with you
                and believe God for divine intervention.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-xl backdrop-blur-xl"
            >
              <Users className="mx-auto mb-5 h-12 w-12 text-blue-200" />

              <h3 className="text-2xl font-bold">
                Biblical Counseling
              </h3>

              <p className="mt-4 leading-8 text-blue-100">
                Receive practical, Bible-based guidance for your family,
                relationships, career, and spiritual growth.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-xl backdrop-blur-xl"
            >
              <Church className="mx-auto mb-5 h-12 w-12 text-blue-200" />

              <h3 className="text-2xl font-bold">
                Worship With Us
              </h3>

              <p className="mt-4 leading-8 text-blue-100">
                Become part of our church family as we worship together,
                experience God's presence, and grow in His Word.
              </p>
            </motion.div>
          </div>

          {/* Closing Quote */}
          <div className="mx-auto mt-20 max-w-4xl rounded-3xl border border-white/10 bg-white/10 p-10 backdrop-blur-xl">
            <p className="text-2xl font-medium italic leading-10 text-blue-100">
              "Come to me, all who labor and are heavy laden, and I will give
              you rest."
            </p>

            <p className="mt-4 text-lg font-semibold text-white">
              — Matthew 11:28
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PastorCTA;