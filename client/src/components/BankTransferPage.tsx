import { motion } from "framer-motion";
import {
  Landmark,
  Copy,
  CheckCircle2,
  ArrowLeft,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import { getGivingMethods, type Giving } from "../services/giving.service";

const BankTransferPage = () => {
  const [copied, setCopied] = useState("");

  const [bankAccounts, setBankAccounts] = useState<Giving[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      const data = await getGivingMethods();

      const accounts = data.filter(
        (item) =>
          item.active &&
          item.bankName &&
          item.accountName &&
          item.accountNumber,
      );

      setBankAccounts(accounts);
    } catch (error) {
      console.error("Failed to load bank accounts:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyAccount = async (id: string, accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);

      setCopied(id);

      setTimeout(() => {
        setCopied("");
      }, 2000);
    } catch (error) {
      console.error("Failed to copy account number:", error);
    }
  };

  if (loading) {
    return (
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-lg text-slate-500">Loading bank accounts...</p>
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
          className="mb-8 inline-flex items-center gap-2 font-medium text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Giving
        </Link>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-indigo-900 p-10 text-white shadow-xl"
        >
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white/20 p-5">
              <Landmark size={40} />
            </div>

            <div>
              <h1 className="text-4xl font-bold">Give via Bank Transfer</h1>

              <p className="mt-3 text-blue-100">
                Transfer your offering, tithe or donation directly into the
                ministry account.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Accounts */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {bankAccounts.length === 0 ? (
            <div className="col-span-2 rounded-3xl bg-white p-12 text-center shadow-lg">
              <Building2 size={50} className="mx-auto text-slate-300" />

              <h2 className="mt-5 text-2xl font-bold text-slate-900">
                No Bank Accounts Available
              </h2>

              <p className="mt-3 text-slate-500">
                The church has not added any bank account yet.
              </p>
            </div>
          ) : (
            bankAccounts.map((account, index) => (
              <motion.div
                key={account._id}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white p-8 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-blue-100 p-4 text-blue-700">
                      <Building2 size={30} />
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold">{account.bankName}</h2>

                      {index === 0 && (
                        <span className="mt-2 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                          Primary Account
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  <div>
                    <p className="text-sm text-slate-500">Account Name</p>

                    <h3 className="mt-1 text-xl font-bold break-all">
                      {account.accountName}
                    </h3>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Account Number</p>

                    <h2 className="mt-2 break-all text-3xl font-bold tracking-widest text-blue-700">
                      {account.accountNumber}
                    </h2>
                  </div>

                  <button
                    onClick={() =>
                      copyAccount(account._id, account.accountNumber)
                    }
                    className="mt-4 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-700 py-4 font-semibold text-white transition hover:bg-blue-800"
                  >
                    {copied === account._id ? (
                      <>
                        <CheckCircle2 size={20} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={20} />
                        Copy Account Number
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 rounded-3xl bg-white p-10 shadow-lg"
        >
          <div className="flex items-center gap-4">
            <ShieldCheck size={34} className="text-emerald-600" />

            <h2 className="text-3xl font-bold">Transfer Instructions</h2>
          </div>

          <div className="mt-8 space-y-5 text-slate-600">
            <div className="flex gap-4">
              <span className="font-bold text-blue-700">1.</span>
              <p>Select any of the ministry bank accounts above.</p>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-blue-700">2.</span>
              <p>Transfer your preferred donation amount.</p>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-blue-700">3.</span>
              <p>Use your full name as the payment reference where possible.</p>
            </div>

            <div className="flex gap-4">
              <span className="font-bold text-blue-700">4.</span>
              <p>
                If you require a receipt, kindly contact the church office with
                your transfer details.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 rounded-3xl bg-gradient-to-r from-emerald-600 to-green-700 p-10 text-center text-white"
        >
          <h2 className="text-3xl font-bold">Need Assistance?</h2>

          <p className="mt-4 text-emerald-100">
            Our finance team is available to assist you with your giving.
          </p>

          <div className="mt-8 flex flex-col gap-3 md:flex-row md:justify-center">
            <div className="rounded-2xl bg-white/10 px-6 py-4 backdrop-blur">
              📞 +234 800 000 0000
            </div>

            <div className="rounded-2xl bg-white/10 px-6 py-4 backdrop-blur">
              ✉ giving@rockofsalvation.org
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BankTransferPage;
