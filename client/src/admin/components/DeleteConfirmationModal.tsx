import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

type DeleteConfirmationModalProps = {
  open: boolean;
  title?: string;
  message?: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

const DeleteConfirmationModal = ({
  open,
  title = "Delete Item",
  message = "Are you sure you want to delete this item? This action cannot be undone.",
  loading = false,
  onCancel,
  onConfirm,
}: DeleteConfirmationModalProps) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md rounded-3xl bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-col items-center border-b p-8">
              <div className="mb-5 rounded-full bg-red-100 p-4 text-red-600">
                <AlertTriangle size={38} />
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                {title}
              </h2>

              <p className="mt-3 text-center leading-7 text-slate-500">
                {message}
              </p>
            </div>

            {/* Footer */}
            <div className="flex gap-4 p-6">
              <button
                onClick={onCancel}
                disabled={loading}
                className="flex-1 rounded-xl border border-slate-300 py-3 font-semibold transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={onConfirm}
                disabled={loading}
                className="flex-1 rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DeleteConfirmationModal;