import { useEffect, useState } from "react";
import { Building2, CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { getBranches, type Branch } from "../services/branch.service";

const BranchesPreview = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBranches = async () => {
      try {
        const data = await getBranches();

        const activeBranches = Array.isArray(data)
          ? data.filter((branch) => branch.isActive)
          : [];

        // Only show the first 2 on the homepage
        setBranches(activeBranches.slice(0, 2));
      } catch (error) {
        console.error("Failed to load branches:", error);
      } finally {
        setLoading(false);
      }
    };

    loadBranches();
  }, []);

  // Don't show the section while loading
  if (loading) {
    return null;
  }

  // Don't show an empty section
  const loadBranches = async () => {
    try {
      setLoading(true);

      const data = await getBranches();

      console.log("PUBLIC BRANCHES:", data);

      const activeBranches = Array.isArray(data)
        ? data.filter((branch) => branch.isActive)
        : [];

      console.log("ACTIVE BRANCHES:", activeBranches);

      setBranches(activeBranches.slice(0, 2));
    } catch (error) {
      console.error("Failed to load branches:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      {/* Background decoration */}

      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-blue-700">
            <Building2 size={18} />
            Our Branches
          </div>

          <h2 className="mt-6 text-4xl font-black text-slate-900 sm:text-5xl">
            Find a Church Near You
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Join us at any of our branches and experience worship, fellowship,
            prayer, and the Word of God.
          </p>
        </motion.div>

        {/* BRANCH CARDS */}

        <div className="grid gap-8 md:grid-cols-2">
          {branches.map((branch, index) => (
            <motion.div
              key={branch._id || branch.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-shadow hover:shadow-2xl"
            >
              {/* IMAGE */}

              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-700 to-sky-600">
                {branch.image ? (
                  <img
                    src={branch.image}
                    alt={branch.name}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Building2 size={80} className="text-white/30" />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase text-blue-700">
                    {branch.isMainBranch ? "Main Branch" : "Branch"}
                  </span>

                  <h3 className="mt-3 text-2xl font-black text-white">
                    {branch.name}
                  </h3>
                </div>
              </div>

              {/* CONTENT */}

              <div className="p-6">
                {/* ADDRESS */}

                <div className="flex gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-blue-700" />

                  <p className="text-slate-600">{branch.address}</p>
                </div>

                {/* SERVICE */}

                <div className="mt-4 flex gap-3">
                  <CalendarDays
                    size={20}
                    className="mt-1 shrink-0 text-blue-700"
                  />

                  <div>
                    <p className="text-sm text-slate-500">Sunday Service</p>

                    <p className="font-semibold text-slate-800">
                      {branch.serviceTime}
                    </p>
                  </div>
                </div>

                {/* BUTTON */}

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <Link
                    to="/branches"
                    className="inline-flex items-center gap-2 font-bold text-blue-700 transition hover:gap-3"
                  >
                    View Branch Details
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIEW ALL */}

        <div className="mt-10 text-center">
          <Link
            to="/branches"
            className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-7 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-blue-800"
          >
            View All Our Branches
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BranchesPreview;
