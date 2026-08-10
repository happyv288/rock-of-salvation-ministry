import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import StaggerContainer from "../components/StaggerContainer";
import { getMinistries, type Ministry } from "../services/ministry.service";


const Ministries = () => {
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMinistries();
  }, []);

  const loadMinistries = async () => {
    try {
      const data = await getMinistries();
      setMinistries(data);
    } catch (error) {
      console.error("Failed to load ministries:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
   
      <section className="bg-slate-50 py-24">
        <StaggerContainer>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
                Ministries
              </span>

              <h2 className="mt-4 text-4xl font-bold text-slate-900">
                Find Your Place To Serve
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
                Every believer has a place to grow, serve and make an impact.
              </p>
            </div>

            {loading ? (
              <div className="py-20 text-center text-slate-500">
                Loading ministries...
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {ministries.map((ministry, index) => (
                  <motion.div
                    key={ministry._id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  >
                    <img
                      src={ministry.image || "/placeholder.jpg"}
                      alt={ministry.name}
                      className="h-60 w-full object-cover"
                    />

                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-slate-900">
                        {ministry.name}
                      </h3>

                      <p className="mt-5 leading-7 text-slate-600">
                        {ministry.description}
                      </p>

                      <div className="mt-6 space-y-2 text-sm text-slate-700">
                        <p>
                          <strong>Leader:</strong> {ministry.leader}
                        </p>

                        <p>
                          <strong>Meeting:</strong> {ministry.meetingDay} •{" "}
                          {ministry.meetingTime}
                        </p>
                      </div>
                      <Link
                        to={`/ministries/${ministry.slug}`}
                        className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
                      >
                        Learn More
                        <ArrowRight className="transition group-hover:translate-x-2" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </StaggerContainer>
      </section>
    </>
  );
};

export default Ministries;
