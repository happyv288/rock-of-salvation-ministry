import { AnimatePresence, motion } from "framer-motion";
import { Smartphone, Copy, CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

import {
  createUSSDDonation,
  type DonationPayload,
} from "../services/giving.service";

type Props = {
  open: boolean;
  onClose: () => void;

  payload: DonationPayload;

  ussdCode: string;

  bankName: string;
  accountName: string;
  accountNumber: string;

  amount: number;
  category: string;
};

const USSDModal = ({
  open,
  onClose,
  payload,
  ussdCode,
  bankName,
  accountName,
  accountNumber,
  amount,
  category,
}: Props) => {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(ussdCode);

      setCopied(true);

      toast.success("USSD code copied");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error("Unable to copy.");
    }
  };

  const handlePaymentDone = async () => {
    try {
      setLoading(true);

      await createUSSDDonation(payload);

      toast.success("Donation submitted successfully. Awaiting verification.");

      onClose();
    } catch {
      toast.error("Unable to record donation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.95, y: 25 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95 }}
          className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          {/* Header */}

          <div className="flex items-center justify-between border-b p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <Smartphone size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">USSD Payment</h2>

                <p className="text-slate-500">
                  Dial the code below to complete your donation.
                </p>
              </div>
            </div>

            <button onClick={onClose}>
              <X />
            </button>
          </div>

          {/* Body */}

          <div className="flex-1 space-y-6 overflow-y-auto p-8">
            <div className="rounded-2xl bg-green-50 p-6">
              <p className="text-sm text-slate-500">USSD Code</p>

              <div className="mt-3 flex items-center justify-between">
                <h2 className="text-3xl font-bold">{ussdCode}</h2>

                <button
                  onClick={copyCode}
                  className="rounded-xl bg-green-700 p-3 text-white"
                >
                  {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-blue-50 p-6">
              <p>Amount</p>

              <h2 className="mt-2 text-4xl font-bold text-blue-700">
                ₦{amount.toLocaleString()}
              </h2>

              <p className="mt-3">
                Category:
                <strong> {category}</strong>
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-5">
              <h3 className="font-semibold">Bank Details</h3>

              <p>
                <strong>Bank:</strong> {bankName}
              </p>

              <p>
                <strong>Account Name:</strong> {accountName}
              </p>

              <p>
                <strong>Account Number:</strong> {accountNumber}
              </p>
            </div>

            <div className="rounded-2xl border bg-slate-50 p-6">
              <h3 className="font-semibold">Instructions</h3>

              <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-600">
                <li>Dial the USSD code above.</li>

                <li>Select your bank.</li>

                <li>Authorize payment.</li>

                <li>
                  Return here and click
                  <strong> I've Completed Payment</strong>.
                </li>

                <li>
                  The church will verify your payment before approving it.
                </li>
              </ol>
            </div>
          </div>

          {/* Footer */}

          <div className="flex justify-end gap-3 border-t p-6">
            <button onClick={onClose} className="rounded-xl border px-6 py-3">
              Close
            </button>

            <button
              onClick={handlePaymentDone}
              disabled={loading}
              className="rounded-xl bg-green-700 px-6 py-3 font-semibold text-white"
            >
              {loading ? "Submitting..." : "I've Completed Payment"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default USSDModal;
