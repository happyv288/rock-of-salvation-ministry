import { X } from "lucide-react";
import type { Prayer } from "../../services/prayer.service";

type PrayerRequestModalProps = {
  open: boolean;
  onClose: () => void;
  request: Prayer | null;
};

const PrayerRequestModal = ({
  open,
  onClose,
  request,
}: PrayerRequestModalProps) => {
  if (!open || !request) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Prayer Request
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold text-slate-500">Name</p>

              <p className="mt-1 text-lg font-medium text-slate-900">
                {request.anonymous ? "Anonymous" : request.name}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-500">Email</p>

              <p className="mt-1 text-slate-800">
                {request.anonymous ? "-" : request.email}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-500">Phone</p>

              <p className="mt-1 text-slate-800">
                {request.phone || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-500">
                Submitted
              </p>

              <p className="mt-1 text-slate-800">
                {request.createdAt
                  ? new Date(request.createdAt).toLocaleString()
                  : "-"}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-500">
                Status
              </p>

              <span
                className={`mt-2 inline-block rounded-full px-4 py-2 text-sm font-semibold ${
                  request.status === "Answered"
                    ? "bg-green-100 text-green-700"
                    : request.status === "Praying"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {request.status}
              </span>
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold text-slate-500">
                Prayer Request
              </p>

              <div className="rounded-xl bg-slate-50 p-5 leading-7 text-slate-700 whitespace-pre-wrap">
                {request.request}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t bg-white px-6 py-5">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrayerRequestModal;