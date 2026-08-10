import { motion } from "framer-motion";
import {
  Target,
  Eye,
  HeartHandshake,
  Cross,
  BookOpen,
  Users,
  HandHeart,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import { churchInfo } from "../data/church";
import SEO from "../components/SEO";

const About = () => {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn more about Rock of Salvation Worldwide Ministry, our mission, vision, and core values."
        url="/about"
      />
      <motion.main
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-slate-50"
      >
      <PageHeader
        title="About Our Church"
        subtitle="Learn more about who we are, our mission, our vision and the calling God has placed upon this ministry."
      />

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-white p-10 shadow-xl"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                <Target className="text-blue-700" size={32} />
              </div>

              <h2 className="text-3xl font-bold text-slate-900">
                Our Mission
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                {churchInfo.about.mission}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-white p-10 shadow-xl"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100">
                <Eye className="text-sky-700" size={32} />
              </div>

              <h2 className="text-3xl font-bold text-slate-900">
                Our Vision
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                {churchInfo.about.vision}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scripture */}
      <section className="bg-blue-700 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Cross className="mx-auto h-14 w-14" />

          <h2 className="mt-8 text-4xl font-bold">
            Our Foundation is Christ
          </h2>

          <p className="mt-8 text-xl leading-9 text-blue-100 italic">
            "Go therefore and make disciples of all nations, baptizing them in
            the name of the Father and of the Son and of the Holy Spirit."
          </p>

          <p className="mt-4 font-semibold">
            — Matthew 28:19
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
                Who We Are
              </span>

              <h2 className="mt-5 text-4xl font-bold text-slate-900">
                A Family Growing Together in Christ
              </h2>

              <p className="mt-8 leading-8 text-slate-600">
                Rock of Salvation Worldwide Ministry is a Christ-centered
                church committed to preaching the Gospel, raising disciples,
                transforming lives and building a strong community of believers.
              </p>

              <p className="mt-6 leading-8 text-slate-600">
                Whether you are visiting for the first time or have been with
                us for years, you are welcome into a loving family where faith,
                hope and purpose are nurtured through God's Word.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-10 shadow-xl">
              <div className="space-y-8">
                <div className="flex gap-5">
                  <BookOpen className="text-blue-700" size={30} />

                  <div>
                    <h3 className="text-xl font-bold">
                      Biblical Teaching
                    </h3>

                    <p className="mt-2 text-slate-600">
                      We teach God's Word with clarity, truth and practical
                      application.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Users className="text-blue-700" size={30} />

                  <div>
                    <h3 className="text-xl font-bold">
                      Christian Fellowship
                    </h3>

                    <p className="mt-2 text-slate-600">
                      Building lasting relationships through love, unity and
                      genuine care.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <HeartHandshake className="text-blue-700" size={30} />

                  <div>
                    <h3 className="text-xl font-bold">
                      Prayer & Worship
                    </h3>

                    <p className="mt-2 text-slate-600">
                      Creating an atmosphere where lives are transformed by
                      God's presence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
              Our Core Values
            </span>

            <h2 className="mt-5 text-4xl font-bold">
              What We Believe In
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              "Faith",
              "Love",
              "Service",
              "Integrity",
            ].map((value) => (
              <motion.div
                key={value}
                whileHover={{ y: -8 }}
                className="rounded-3xl bg-slate-50 p-8 text-center shadow-lg"
              >
                <HandHeart className="mx-auto text-blue-700" size={40} />

                <h3 className="mt-6 text-2xl font-bold">
                  {value}
                </h3>

                <p className="mt-4 text-slate-600">
                  Living out Christ's example through every area of life.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-blue-700 to-sky-600 px-10 py-20 text-center text-white shadow-xl">
          <HeartHandshake className="mx-auto h-14 w-14" />

          <h2 className="mt-8 text-4xl font-bold">
            We'd Love to Welcome You
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Join us this Sunday and experience powerful worship, inspiring
            biblical teaching, heartfelt prayer and a loving church family
            where everyone belongs.
          </p>

          <a
            href="/contact"
            className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
          >
            Plan Your Visit
          </a>
        </div>
      </section>
    </motion.main>
    </>
  );
};

export default About;