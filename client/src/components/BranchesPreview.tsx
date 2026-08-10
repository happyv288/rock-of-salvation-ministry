import { useEffect, useState } from "react";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { getBranches, type Branch } from "../services/branch.service";

const BranchesPreview = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBranches = async () => {
      try {
        setLoading(true);

        const data = await getBranches();

        const activeBranches = Array.isArray(data)
          ? data.filter((branch) => branch.isActive)
          : [];

        setBranches(activeBranches.slice(0, 3));
      } catch (error) {
        console.error("Failed to load branches:", error);
        setBranches([]);
      } finally {
        setLoading(false);
      }
    };

    loadBranches();
  }, []);

  return (
    <section className="bg-slate-50 px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-bold uppercase tracking-wider text-blue-700">
            <Building2 size={18} />
            Our Branches
          </div>

          <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl lg:text-5xl">
            Find a Church Near You
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Worship with us at any of our branches and experience the love of
            God in a welcoming church family.
          </p>
        </motion.div>

        {/* LOADING */}
        {loading && (
          <div className="py-12 text-center">
            <p className="text-slate-500">Loading our branches...</p>
          </div>
        )}

        {/* NO BRANCHES */}
        {!loading && branches.length === 0 && (
          <div className="rounded-3xl bg-white p-10 text-center shadow-lg">
            <Building2 size={55} className="mx-auto text-slate-300" />

            <h3 className="mt-4 text-xl font-bold text-slate-800">
              Our branches
            </h3>

            <p className="mt-2 text-slate-500">
              Branch information will be available soon.
            </p>
          </div>
        )}

        {/* BRANCHES */}
        {!loading && branches.length > 0 && (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch, index) => (
              <motion.article
                key={branch._id || branch.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="relative h-52 overflow-hidden bg-gradient-to-br from-blue-700 to-sky-600">
                  {branch.image ? (
                    <img
                      src={branch.image}
                      alt={branch.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Building2 size={75} className="text-white/30" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase text-blue-700">
                      {branch.isMainBranch ? "Main Branch" : "Branch"}
                    </span>

                    <h3 className="mt-2 text-xl font-black text-white">
                      {branch.name}
                    </h3>
                  </div>
                </div>

                {/* DETAILS */}
                <div className="p-6">
                  <div className="flex gap-3 text-slate-600">
                    <MapPin size={20} className="mt-1 shrink-0 text-blue-700" />

                    <p className="text-sm leading-6">{branch.address}</p>
                  </div>

                  <div className="mt-4">
                    <p className="text-sm font-semibold text-slate-500">
                      Sunday Service
                    </p>

                    <p className="mt-1 font-bold text-slate-800">
                      {branch.serviceTime}
                    </p>
                  </div>

                  {branch.pastorName && (
                    <p className="mt-3 text-sm text-slate-600">
                      Pastor:{" "}
                      <span className="font-semibold text-slate-800">
                        {branch.pastorName}
                      </span>
                    </p>
                  )}

                  <Link
                    to="/branches"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-blue-700 transition hover:text-blue-900"
                  >
                    View Branch
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* VIEW ALL */}
        {!loading && branches.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              to="/branches"
              className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              View All Branches
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BranchesPreview;
