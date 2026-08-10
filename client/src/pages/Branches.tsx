import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { getBranches, type Branch } from "../services/branch.service";
import SEO from "../components/SEO";

const Branches = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBranches = async () => {
      try {
        setLoading(true);

        const data = await getBranches();

        console.log("PUBLIC BRANCHES:", data);

        const activeBranches = Array.isArray(data)
          ? data.filter((branch) => branch.isActive)
          : [];

        setBranches(activeBranches);
      } catch (error) {
        console.error("Failed to load branches:", error);
        setBranches([]);
      } finally {
        setLoading(false);
      }
    };

    loadBranches();
  }, []);

  /**
   * Convert a Nigerian phone number to a WhatsApp-friendly format.
   *
   * Example:
   * 08080030065 -> 2348080030065
   */
  const getWhatsAppLink = (phone?: string) => {
    if (!phone) return "";

    let cleaned = phone.replace(/\D/g, "");

    if (cleaned.startsWith("0")) {
      cleaned = `234${cleaned.substring(1)}`;
    }

    if (!cleaned.startsWith("234")) {
      cleaned = `234${cleaned}`;
    }

    return `https://wa.me/${cleaned}`;
  };

  return (
    <>
      <SEO
        title="Our Branches"
        description="Find Rock of Salvation Worldwide Ministry branches, service times, locations, pastors and contact information."
        url="/branches"
      />

      <main className="min-h-screen bg-slate-50">
        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-6 py-20 text-white sm:py-24 lg:py-28">
          {/* Decorative circles */}

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5" />

          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5" />

          <div className="relative mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold uppercase tracking-wider backdrop-blur-sm"
            >
              <Building2 size={18} />
              Our Branches
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl"
            >
              Find a Church Near You
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg"
            >
              Worship with us at any of our branches. Come experience
              God's presence, connect with our church family and grow
              together in faith.
            </motion.p>
          </div>
        </section>

        {/* =====================================================
            CONTENT
        ===================================================== */}

        <section className="px-6 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">
            {/* =================================================
                LOADING
            ================================================= */}

            {loading && (
              <div className="grid gap-8 md:grid-cols-2">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="overflow-hidden rounded-3xl bg-white shadow-lg"
                  >
                    <div className="h-64 animate-pulse bg-slate-200" />

                    <div className="space-y-5 p-7">
                      <div className="h-7 w-2/3 animate-pulse rounded bg-slate-200" />

                      <div className="h-5 w-full animate-pulse rounded bg-slate-200" />

                      <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />

                      <div className="h-12 w-1/2 animate-pulse rounded-full bg-slate-200" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* =================================================
                EMPTY STATE
            ================================================= */}

            {!loading && branches.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-xl sm:p-14"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                  <Building2
                    size={40}
                    className="text-blue-700"
                  />
                </div>

                <h2 className="mt-6 text-2xl font-black text-slate-900 sm:text-3xl">
                  Our branches are coming soon
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  We are preparing more locations to serve you.
                  Please check back soon for information about our
                  church branches.
                </p>

                <Link
                  to="/"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
                >
                  Back to Home
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            )}

            {/* =================================================
                BRANCHES
            ================================================= */}

            {!loading && branches.length > 0 && (
              <>
                <div className="mb-10 text-center">
                  <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                    Worship With Us
                  </p>

                  <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
                    Our Church Locations
                  </h2>

                  <p className="mx-auto mt-4 max-w-2xl text-slate-600">
                    Choose the branch closest to you and join us for
                    worship.
                  </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  {branches.map((branch, index) => {
                    const whatsappNumber =
                      branch.whatsapp || branch.phone;

                    const whatsappLink =
                      getWhatsAppLink(whatsappNumber);

                    return (
                      <motion.article
                        key={branch._id || branch.name}
                        initial={{
                          opacity: 0,
                          y: 40,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        viewport={{
                          once: true,
                          amount: 0.15,
                        }}
                        transition={{
                          duration: 0.6,
                          delay: index * 0.08,
                        }}
                        className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                      >
                        {/* IMAGE */}

                        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-800 to-sky-500">
                          {branch.image ? (
                            <img
                              src={branch.image}
                              alt={`${branch.name} - Rock of Salvation`}
                              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <Building2
                                size={90}
                                className="text-white/30"
                              />
                            </div>
                          )}

                          {/* Image overlay */}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                          {/* Active badge */}

                          <div className="absolute right-5 top-5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                              <CheckCircle2 size={14} />
                              Open
                            </span>
                          </div>

                          {/* Branch title */}

                          <div className="absolute bottom-6 left-6 right-6">
                            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-700 shadow">
                              {branch.isMainBranch
                                ? "Main Branch"
                                : "Branch"}
                            </span>

                            <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">
                              {branch.name}
                            </h2>
                          </div>
                        </div>

                        {/* DETAILS */}

                        <div className="p-7 sm:p-8">
                          {/* ADDRESS */}

                          <div className="flex gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                              <MapPin
                                size={20}
                                className="text-blue-700"
                              />
                            </div>

                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Address
                              </p>

                              <p className="mt-1 leading-7 text-slate-700">
                                {branch.address}
                              </p>
                            </div>
                          </div>

                          {/* SERVICE */}

                          <div className="mt-6 flex gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                              <CalendarDays
                                size={20}
                                className="text-blue-700"
                              />
                            </div>

                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Sunday Service
                              </p>

                              <p className="mt-1 font-bold text-slate-800">
                                {branch.serviceTime}
                              </p>
                            </div>
                          </div>

                          {/* PASTOR */}

                          {branch.pastorName && (
                            <div className="mt-6 flex gap-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                                <Building2
                                  size={20}
                                  className="text-blue-700"
                                />
                              </div>

                              <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                  Branch Pastor
                                </p>

                                <p className="mt-1 font-bold text-slate-800">
                                  {branch.pastorName}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* PHONE */}

                          {branch.phone && (
                            <div className="mt-6 flex gap-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                                <Phone
                                  size={20}
                                  className="text-blue-700"
                                />
                              </div>

                              <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                  Contact
                                </p>

                                <a
                                  href={`tel:${branch.phone}`}
                                  className="mt-1 block font-bold text-blue-700 hover:underline"
                                >
                                  {branch.phone}
                                </a>
                              </div>
                            </div>
                          )}

                          {/* DESCRIPTION */}

                          {branch.description && (
                            <p className="mt-7 border-t border-slate-100 pt-6 leading-7 text-slate-600">
                              {branch.description}
                            </p>
                          )}

                          {/* ACTIONS */}

                          <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                            {/* MAP */}

                            {branch.mapLink && (
                              <a
                                href={branch.mapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
                              >
                                <MapPin size={18} />
                                Directions
                              </a>
                            )}

                            {/* CALL */}

                            {branch.phone && (
                              <a
                                href={`tel:${branch.phone}`}
                                className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-3 font-semibold text-blue-700 transition hover:bg-blue-100"
                              >
                                <Phone size={17} />
                                Call
                              </a>
                            )}

                            {/* WHATSAPP */}

                            {whatsappLink && (
                              <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-green-50 px-5 py-3 font-semibold text-green-700 transition hover:bg-green-100"
                              >
                                <MessageCircle size={17} />
                                WhatsApp
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </>
            )}

            {/* =================================================
                BACK HOME
            ================================================= */}

            {!loading && (
              <div className="mt-14 text-center">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
                >
                  ← Back to Home
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default Branches;