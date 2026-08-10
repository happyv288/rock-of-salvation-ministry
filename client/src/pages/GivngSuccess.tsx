import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Home, Heart } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { verifyPaystack, verifyFlutterwave } from "../services/giving.service";
import SEO from "../components/SEO";

const GivingSuccess = () => {
  const [searchParams] = useSearchParams();

  const reference = searchParams.get("reference");
  const transactionId = searchParams.get("transaction_id");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        if (reference) {
          const res = await verifyPaystack(reference);

          if (res.success) {
            toast.success("Donation Successful");
          } else {
            toast.error("Unable to verify payment.");
          }
        }

        if (transactionId) {
          const res = await verifyFlutterwave(transactionId);

          if (res.success) {
            toast.success("Donation Successful");
          } else {
            toast.error("Unable to verify payment.");
          }
        }
      } catch (error) {
        console.error(error);
        toast.error("Unable to verify payment.");
      }
    };

    verifyPayment();
  }, [reference, transactionId]);

  return (
    <>
      <SEO
        title="Giving Success"
        description="Your donation has been received and processed successfully."
        url="/give/success"
      />
      <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-blue-50 px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl rounded-3xl bg-white p-10 text-center shadow-2xl"
        >
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 size={60} className="text-emerald-600" />
          </div>

          <h1 className="mt-8 text-4xl font-bold text-slate-900">
            Thank You For Your Giving!
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Your generosity helps us spread the Gospel, disciple believers,
            support missions and transform lives through the love of Jesus
            Christ.
          </p>

          <div className="mt-10 rounded-2xl bg-blue-50 p-6">
            <Heart className="mx-auto mb-3 text-red-500" size={32} />

            <p className="italic text-slate-700">
              "Each one must give as he has decided in his heart, not
              reluctantly or under compulsion, for God loves a cheerful giver."
            </p>

            <p className="mt-3 font-semibold text-blue-700">
              — 2 Corinthians 9:7
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-700 px-8 py-4 font-semibold text-white hover:bg-blue-800"
            >
              <Home size={18} />
              Back Home
            </Link>

            <Link
              to="/sermons"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-700 px-8 py-4 font-semibold text-blue-700 hover:bg-blue-50"
            >
              Watch Sermons
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default GivingSuccess;
