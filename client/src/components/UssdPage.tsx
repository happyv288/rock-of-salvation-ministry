import { motion } from "framer-motion";
import {
  Smartphone,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { getGivingMethods, type Giving } from "../services/giving.service";

const UssdPage = () => {
  const [methods, setMethods] = useState<Giving[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMethods();
  }, []);

  const loadMethods = async () => {
    try {
      const data = await getGivingMethods();

      const activeMethods = data.filter((item) => item.active && item.ussdCode);

      setMethods(activeMethods);
    } catch (error) {
      console.error("Failed to load USSD methods:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-lg text-slate-500">Loading USSD methods...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Back */}
        <Link
          to="/give"
          className="mb-8 inline-flex items-center gap-2 font-medium text-purple-700 hover:text-purple-800"
        >
          <ArrowLeft size={18} />
          Back to Giving
        </Link>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 p-10 text-white shadow-xl"
        >
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white/20 p-5">
              <Smartphone size={40} />
            </div>

            <div>
              <h1 className="text-4xl font-bold">Give via USSD</h1>

              <p className="mt-3 text-purple-100">
                No internet? No problem. Use your bank's USSD code to make your
                donation quickly and securely.
              </p>
            </div>
          </div>
        </motion.div>

        {/* USSD Banks */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {methods.length === 0 ? (
            <div className="col-span-full rounded-3xl bg-white p-12 text-center shadow-lg">
              <PhoneCall size={50} className="mx-auto text-slate-300" />

              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                No USSD Codes Available
              </h2>

              <p className="mt-3 text-slate-500">
                The church has not configured any USSD codes yet.
              </p>
            </div>
          ) : (
            methods.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                }}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                  <PhoneCall size={30} />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-slate-900">
                  {item.bankName}
                </h2>

                <div className="mt-6 rounded-2xl bg-slate-100 p-5 text-center">
                  <p className="text-sm text-slate-500">Dial</p>

                  <h3 className="mt-2 text-3xl font-bold text-purple-700">
                    {item.ussdCode}
                  </h3>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 rounded-3xl bg-white p-10 shadow-lg"
        >
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-emerald-600" size={34} />

            <h2 className="text-3xl font-bold text-slate-900">
              How to Give Using USSD
            </h2>
          </div>

          <div className="mt-8 space-y-6">
            {[
              "Dial your bank's USSD code.",
              "Select Transfer or Payment.",
              "Enter the church bank account number.",
              "Input the amount you wish to give.",
              "Confirm using your transaction PIN.",
              "Keep your transaction receipt for your records.",
            ].map((step) => (
              <div key={step} className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 text-emerald-600" size={22} />

                <p className="leading-7 text-slate-600">{step}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 rounded-3xl bg-gradient-to-r from-purple-700 to-pink-700 p-10 text-center text-white shadow-xl"
        >
          <h2 className="text-3xl font-bold">Fast • Secure • Convenient</h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-purple-100">
            USSD giving works on any mobile phone without an internet
            connection. Simply dial your bank's code and complete your donation
            in a few easy steps.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default UssdPage;
