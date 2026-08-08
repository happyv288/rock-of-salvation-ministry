import { AnimatePresence, motion } from "framer-motion";
import { Building2, Copy, CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  createBankTransferDonation,
  type DonationPayload,
} from "../services/giving.service";

type Props = {
  open: boolean;
  onClose: () => void;

  payload: DonationPayload;

  bankName: string;
  accountName: string;
  accountNumber: string;
  amount: number;
  category: string;
};

const BankTransferModal = ({
  open,
  onClose,
  payload,
  bankName,
  accountName,
  accountNumber,
  amount,
  category,
}: Props) => {
  const navigate = useNavigate();

  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);

      setCopied(true);

      toast.success("Account number copied");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error("Unable to copy account number.");
    }
  };

  const handlePaymentMade = async () => {
    try {
      setLoading(true);

      const res = await createBankTransferDonation(payload);

      if (res.success) {
        toast.success(
          "Thank you! Your payment has been submitted for verification.",
        );

        onClose();

        navigate("/giving-success");
      } else {
        toast.error(res.message || "Unable to submit donation.");
      }
    } catch (error) {
      console.error(error);

      toast.error("Something went wrong.");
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
          initial={{ scale: 0.95, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          {/* Header */}

          <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <Building2 size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Bank Transfer</h2>

                <p className="text-slate-500">
                  Complete your donation using the details below.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 transition hover:bg-slate-100"
            >
              <X size={22} />
            </button>
          </div>

          {/* Body */}

          <div className="flex-1 space-y-6 overflow-y-auto p-8">
            <div className="rounded-2xl bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Bank Name</p>

              <h3 className="mt-2 text-xl font-bold">{bankName}</h3>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Account Name</p>

              <h3 className="mt-2 text-xl font-bold">{accountName}</h3>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Account Number</p>

              <div className="mt-3 flex items-center justify-between gap-3">
                <h3 className="text-3xl font-bold tracking-widest">
                  {accountNumber}
                </h3>

                <button
                  onClick={copyAccount}
                  className="rounded-xl bg-blue-700 p-3 text-white transition hover:bg-blue-800"
                >
                  {copied ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-6">
              <p className="text-slate-600">Donation Amount</p>

              <h2 className="mt-2 text-4xl font-bold text-emerald-700">
                ₦{amount.toLocaleString()}
              </h2>

              <p className="mt-3 text-slate-700">
                Category: <strong>{category}</strong>
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h4 className="font-semibold text-blue-800">Important</h4>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
                <li>Transfer the exact amount shown above.</li>
                <li>Use your name as the payment reference.</li>
                <li>
                  Click <strong>I've Made Payment</strong> only after you have
                  completed the transfer.
                </li>
                <li>
                  Your donation will be marked as{" "}
                  <strong>Pending Verification</strong> until the church
                  confirms receipt.
                </li>
              </ul>
            </div>
          </div>

          {/* Footer */}

          <div className="sticky bottom-0 flex justify-end gap-3 border-t bg-white p-6">
            <button
              onClick={onClose}
              className="rounded-xl border px-6 py-3 transition hover:bg-slate-100"
            >
              Close
            </button>

            <button
              onClick={handlePaymentMade}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <CheckCircle2 size={18} />
              {loading ? "Submitting..." : "I've Made Payment"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BankTransferModal;
