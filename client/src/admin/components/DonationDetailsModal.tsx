import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  User,
  Mail,
  Phone,
  Wallet,
  CreditCard,
  CalendarDays,
  Hash,
  FileText,
  Printer,
  Send,
} from "lucide-react";

import type { Donation } from "../../services/donation.service";

type DonationDetailsModalProps = {
  open: boolean;
  donation: Donation | null;
  onClose: () => void;
};

const DetailRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) => (
  <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-4">
    <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
      <Icon size={20} />
    </div>

    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-900">{value}</p>
    </div>
  </div>
);

const DonationDetailsModal = ({
  open,
  donation,
  onClose,
}: DonationDetailsModalProps) => {
  if (!open || !donation) return null;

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
            scale: 0.9,
            opacity: 0,
            y: 20,
          }}
          animate={{
            scale: 1,
            opacity: 1,
            y: 0,
          }}
          exit={{
            scale: 0.95,
            opacity: 0,
          }}
          className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          {/* Header */}

          <div className="flex items-center justify-between border-b p-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Donation Details
              </h2>

              <p className="mt-2 text-slate-500">
                Complete transaction information
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-xl p-2 transition hover:bg-slate-100"
            >
              <X />
            </button>
          </div>

          {/* Body */}

          <div className="flex-1 overflow-y-auto p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <DetailRow
                icon={User}
                label="Donor"
                value={donation.donor}
              />

              <DetailRow
                icon={Mail}
                label="Email"
                value={donation.email}
              />

              <DetailRow
                icon={Phone}
                label="Phone"
                value={donation.phone || "-"}
              />

              <DetailRow
                icon={Wallet}
                label="Giving Category"
                value={donation.category}
              />

              <DetailRow
                icon={CreditCard}
                label="Payment Method"
                value={donation.method}
              />

              <DetailRow
                icon={CalendarDays}
                label="Date"
                value={
                  donation.createdAt
                    ? new Date(donation.createdAt).toLocaleDateString()
                    : "-"
                }
              />

              <DetailRow
                icon={Hash}
                label="Transaction ID"
                value={donation.transactionId || "-"}
              />

              <DetailRow
                icon={Hash}
                label="Status"
                value={donation.status}
              />
            </div>

            {/* Amount */}

            <div className="mt-8 rounded-3xl bg-emerald-50 p-8 text-center">
              <p className="text-lg text-slate-600">
                Donation Amount
              </p>

              <h1 className="mt-3 text-5xl font-bold text-emerald-700">
                ₦{donation.amount.toLocaleString()}
              </h1>

              <span
                className={`mt-5 inline-block rounded-full px-5 py-2 text-sm font-semibold ${
                  donation.status === "Completed"
                    ? "bg-emerald-100 text-emerald-700"
                    : donation.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {donation.status}
              </span>
            </div>

            {/* Notes */}

            <div className="mt-8 rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex items-center gap-3">
                <FileText
                  size={22}
                  className="text-emerald-600"
                />

                <h3 className="text-xl font-bold">
                  Notes
                </h3>
              </div>

              <p className="leading-7 text-slate-600">
                {donation.anonymous
                  ? "Anonymous donation."
                  : "No additional notes were provided for this donation."}
              </p>
            </div>
          </div>

          {/* Footer */}

          <div className="flex flex-wrap justify-end gap-4 border-t p-6">
            <button className="flex items-center gap-2 rounded-xl border px-6 py-3 font-semibold transition hover:bg-slate-100">
              <Printer size={18} />
              Print Receipt
            </button>

            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
              <Send size={18} />
              Send Receipt
            </button>

            <button
              onClick={onClose}
              className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DonationDetailsModal;