import { AnimatePresence, motion } from "framer-motion";
import { Building2, CheckCircle2, Printer, X } from "lucide-react";

import type { Donation } from "../../services/donation.service";

type PrintReceiptModalProps = {
  open: boolean;
  donation: Donation | null;
  onClose: () => void;
};

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between border-b border-dashed py-3">
    <span className="font-medium text-slate-500">{label}</span>

    <span className="font-semibold text-slate-900">{value}</span>
  </div>
);

const PrintReceiptModal = ({
  open,
  donation,
  onClose,
}: PrintReceiptModalProps) => {
  if (!open || !donation) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm print:hidden"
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
          className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          {/* Header */}

          <div className="flex items-center justify-between border-b p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                <Building2 size={30} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Donation Receipt</h2>

                <p className="text-slate-500">
                  Rock of Salvation Worldwide Ministry
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X />
            </button>
          </div>

          {/* Receipt */}

          <div id="receipt" className="overflow-y-auto bg-slate-50 p-10">
            <div className="rounded-3xl bg-white p-10 shadow">
              <div className="border-b pb-8 text-center">
                <h1 className="text-3xl font-bold text-emerald-700">
                  Rock of Salvation Worldwide Ministry
                </h1>

                <p className="mt-2 text-slate-500">Official Donation Receipt</p>
              </div>

              <div className="mt-8 space-y-3">
                <Row label="Donor" value={donation.donor} />

                <Row label="Email" value={donation.email} />

                <Row label="Category" value={donation.category} />

                <Row
                  label="Amount"
                  value={`₦${donation.amount.toLocaleString()}`}
                />

                <Row label="Payment Method" value={donation.method} />

                <Row
                  label="Date"
                  value={
                    donation.createdAt
                      ? new Date(donation.createdAt).toLocaleDateString()
                      : "-"
                  }
                />

                <Row
                  label="Transaction ID"
                  value={donation.transactionId || "-"}
                />

                <Row label="Status" value={donation.status} />
              </div>

              <div className="mt-10 rounded-2xl bg-emerald-50 p-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-600" />

                  <p className="font-semibold text-emerald-700">
                    Thank you for your generous giving.
                  </p>
                </div>

                <p className="mt-4 leading-7 text-slate-600">
                  Your financial support enables us to preach the Gospel, reach
                  communities, and impact lives for Christ.
                </p>
              </div>

              <div className="mt-14 flex justify-between">
                <div>
                  <p className="font-semibold">____________________</p>

                  <p className="mt-2 text-sm text-slate-500">
                    Authorized Signature
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold">____________________</p>

                  <p className="mt-2 text-sm text-slate-500">Church Stamp</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}

          <div className="flex justify-end gap-4 border-t p-6">
            <button
              onClick={onClose}
              className="rounded-xl border px-6 py-3 font-semibold hover:bg-slate-100"
            >
              Close
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              <Printer size={18} />
              Print Receipt
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PrintReceiptModal;
