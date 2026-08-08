import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Send, X } from "lucide-react";

import {
  sendDonationReceipt,
  type Donation,
} from "../../services/donation.service";

import toast from "react-hot-toast";

type SendReceiptModalProps = {
  open: boolean;
  donation: Donation | null;
  onClose: () => void;
};

const SendReceiptModal = ({
  open,
  donation,
  onClose,
}: SendReceiptModalProps) => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sendCopy, setSendCopy] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (donation) {
      setSubject("Your Donation Receipt");

      setMessage(`Dear ${donation.donor},

Thank you for your generous donation of ₦${donation.amount.toLocaleString()} towards ${donation.category}.

Your support helps us continue spreading the Gospel and serving our community.

Transaction ID: ${donation.transactionId || "N/A"}

May God richly bless you.

Rock of Salvation Worldwide Ministry`);
    }
  }, [donation]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  if (!open || !donation) return null;

  const handleSend = async () => {
    try {
      setSending(true);

      await sendDonationReceipt(donation._id, {
        subject,
        message,
        sendCopy,
      });

      toast.success("Receipt sent successfully.");

      onClose();
    } catch (error: any) {
      console.error("========== RECEIPT ERROR ==========");
      console.error(error);
      console.error(error.response);
      console.error(error.response?.data);
      console.error("===================================");

      toast.error(error.response?.data?.message || "Failed to send receipt.");
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 30,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
          }}
          transition={{ duration: 0.25 }}
          className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          {/* Header */}

          <div className="flex items-center justify-between border-b p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                <Mail size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Send Donation Receipt
                </h2>

                <p className="text-sm text-slate-500">
                  Email a donation receipt to the donor.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 transition hover:bg-slate-100"
            >
              <X />
            </button>
          </div>

          {/* Body */}

          <div className="flex-1 space-y-6 overflow-y-auto p-6">
            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Recipient
              </label>

              <input
                readOnly
                value={donation.email}
                className="w-full rounded-xl border bg-slate-50 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Subject
              </label>

              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Message
              </label>

              <textarea
                rows={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <label className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <input
                type="checkbox"
                checked={sendCopy}
                onChange={(e) => setSendCopy(e.target.checked)}
              />

              <span className="text-sm font-medium text-slate-700">
                Send a copy to the church email
              </span>
            </label>
          </div>

          {/* Footer */}

          <div className="flex flex-col-reverse gap-3 border-t p-6 sm:flex-row sm:justify-end">
            <button
              onClick={onClose}
              className="rounded-xl border px-6 py-3 font-semibold transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              disabled={sending}
              onClick={handleSend}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              <Send size={18} />
              {sending ? "Sending..." : "Send Receipt"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SendReceiptModal;
