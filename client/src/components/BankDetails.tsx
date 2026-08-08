import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Copy,
  Check,
  Landmark,
  QrCode,
  ShieldCheck,
} from "lucide-react";

import { getGivingMethods, type Giving } from "../services/giving.service";

const BankDetails = () => {
  const [copied, setCopied] = useState("");
  const [bankAccounts, setBankAccounts] = useState<Giving[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBankAccounts();
  }, []);

  const loadBankAccounts = async () => {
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
 const qrMethod = bankAccounts.find(
  (item) => item.qrCode?.trim()
);

const paymentMethod = bankAccounts.find(
  (item) => item.paymentLink?.trim()
);

  const handleCopy = async (value: string, key: string) => {
    await navigator.clipboard.writeText(value);

    setCopied(key);

    setTimeout(() => {
      setCopied("");
    }, 2000);
  };

  if (loading) {
   
return (
  <section
    id="bank-details"
    className="bg-white py-20 lg:py-28"
  >
    <div className="mx-auto max-w-7xl px-6 lg:px-8">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-16 max-w-3xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
          <Landmark size={18} />
          Bank Transfer
        </span>

        <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
          Give by Bank Transfer
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          You can support the ministry by transferring directly to any of the
          church bank accounts below.
        </p>
      </motion.div>

      {/* Main Grid */}
      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">

        {/* LEFT SIDE */}
        <div className="space-y-8">
          {bankAccounts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 py-16 text-center">
              <h3 className="text-2xl font-bold text-slate-900">
                No Bank Accounts Available
              </h3>

              <p className="mt-4 text-slate-500">
                The church has not added any bank accounts yet.
              </p>
            </div>
          ) : (
            bankAccounts.map((account, index) => (
              <motion.div
                key={account._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
              >
                <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-8 text-white">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-white/20 p-4">
                      <Building2 size={34} />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold">
                        {account.bankName}
                      </h3>

                      <p className="text-blue-100">
                        Church Bank Account
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 p-8">

                  <div>
                    <p className="mb-2 text-sm font-medium uppercase tracking-wide text-slate-500">
                      Account Name
                    </p>

                    <div className="flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 md:flex-row md:items-center md:justify-between">
                      <h4 className="break-all text-xl font-bold text-slate-900">
                        {account.accountName}
                      </h4>

                      <button
                        onClick={() =>
                          handleCopy(
                            account.accountName,
                            `${account._id}-name`
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                      >
                        {copied === `${account._id}-name` ? (
                          <>
                            <Check size={18} />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={18} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-medium uppercase tracking-wide text-slate-500">
                      Account Number
                    </p>

                    <div className="flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 md:flex-row md:items-center md:justify-between">
                      <h4 className="break-all text-3xl font-bold tracking-widest text-blue-700">
                        {account.accountNumber}
                      </h4>

                      <button
                        onClick={() =>
                          handleCopy(
                            account.accountNumber,
                            `${account._id}-number`
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                      >
                        {copied === `${account._id}-number` ? (
                          <>
                            <Check size={18} />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={18} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-800 p-8 text-center text-white shadow-xl">
            {qrMethod ? (
              <>
                <img
                  src={qrMethod.qrCode}
                  alt="QR Code"
                  className="mx-auto h-56 w-56 rounded-xl bg-white object-contain p-3"
                />

                <h3 className="mt-6 text-2xl font-bold">
                  Scan to Give
                </h3>

                <p className="mt-4 text-blue-100">
                  Scan this QR code with your banking app.
                </p>
              </>
            ) : (
              <>
                <QrCode
                  size={70}
                  className="mx-auto"
                />

                <h3 className="mt-6 text-2xl font-bold">
                  QR Code Not Available
                </h3>

                <p className="mt-4 text-blue-100">
                  The church has not configured a QR code yet.
                </p>
              </>
            )}
          </div>

          {paymentMethod && (
            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900">
                Online Giving
              </h3>

              <p className="mt-4 text-slate-600">
                Prefer giving online? Use our secure payment page.
              </p>

              <a
                href={paymentMethod.paymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-4 font-semibold text-white hover:bg-emerald-700"
              >
                Give Online
              </a>
            </div>
          )}

          <div className="rounded-3xl bg-slate-50 p-8 shadow-lg">
            <ShieldCheck
              size={42}
              className="text-blue-700"
            />

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Secure Giving
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              Every donation is processed securely. Please verify the account
              details before making your transfer.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  </section>
  )
 }
};

export default BankDetails;
