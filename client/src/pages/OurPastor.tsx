import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { UserRound } from "lucide-react";

import PastorHero from "../components/PastorHero";
import PastorBiography from "../components/PastorBiography";
import PastorTimeline from "../components/PastorTimeline";
import PastorQuote from "../components/PastorQuote";
import PastorCTA from "../components/PastorCTA";
import PageHeader from "../components/PageHeader";

import { getPastor, type Pastor } from "../services/pastor.service";
import SEO from "../components/SEO";

const OurPastor = () => {
  const [pastor, setPastor] = useState<Pastor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPastor = async () => {
      try {
        const data = await getPastor();
        setPastor(data);
      } catch (error) {
        console.error("Failed to load pastor:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPastor();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear",
            }}
            className="mx-auto mb-6 h-14 w-14 rounded-full border-4 border-blue-200 border-t-blue-700"
          />

          <h2 className="text-2xl font-bold text-slate-800">
            Loading Pastor Information...
          </h2>

          <p className="mt-2 text-slate-500">Please wait a moment.</p>
        </div>
      </main>
    );
  }

  if (!pastor) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg rounded-3xl bg-white p-12 text-center shadow-xl"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
            <UserRound className="text-blue-700" size={42} />
          </div>

          <h1 className="mt-8 text-3xl font-bold text-slate-900">
            Pastor Information Unavailable
          </h1>

          <p className="mt-5 leading-8 text-slate-600">
            We couldn't retrieve the pastor's information at this time. Please
            check back later.
          </p>
        </motion.div>
      </main>
    );
  }

  return (
    <>
      <SEO
        title="Our Pastor"
        description="Learn more about our pastor and his ministry at Rock of Salvation Worldwide Ministry."
        url="/pastor"
      />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="bg-slate-50"
      >
        <PageHeader
          title="Meet Our Pastor"
          subtitle="A servant of God committed to preaching the Gospel, building lives and leading people into a deeper relationship with Jesus Christ."
        />

        <PastorHero pastor={pastor} />

        <PastorBiography pastor={pastor} />

        <PastorTimeline pastor={pastor} />

        <PastorQuote pastor={pastor} />

        <PastorCTA />
      </motion.main>
    </>
  );
};

export default OurPastor;
