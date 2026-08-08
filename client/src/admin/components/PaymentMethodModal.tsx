import { useEffect, useState, type ChangeEvent } from "react";
import { X } from "lucide-react";

import {
  createGivingMethod,
  updateGivingMethod,
  type Giving,
} from "../../services/giving.service";

type PaymentMethodModalProps = {
  open: boolean;
  onClose: () => void;
  method: Giving | null;
};

const PaymentMethodModal = ({
  open,
  onClose,
  method,
}: PaymentMethodModalProps) => {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    bankName: "",
    accountName: "",
    accountNumber: "",
    paymentLink: "",
    qrCode: "",
    description: "",
    active: true,
  });

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  useEffect(() => {
    if (method) {
      setForm({
        title: method.title,
        bankName: method.bankName,
        accountName: method.accountName,
        accountNumber: method.accountNumber,
        paymentLink: method.paymentLink || "",
        qrCode: method.qrCode || "",
        description: method.description || "",
        active: method.active,
      });
    } else {
      setForm({
        title: "",
        bankName: "",
        accountName: "",
        accountNumber: "",
        paymentLink: "",
        qrCode: "",
        description: "",
        active: true,
      });
    }
  }, [method]);

  if (!open) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (method) {
        await updateGivingMethod(method._id, form);
      } else {
        await createGivingMethod(form);
      }

      onClose();
    } catch (error) {
      console.error("Failed to save payment method", error);
      alert("Failed to save payment method.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm">
      <div className="flex h-full items-center justify-center p-4">
        <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b p-6">
            <h2 className="text-2xl font-bold">
              {method ? "Edit Giving Method" : "Add Giving Method"}
            </h2>

            <button
              onClick={onClose}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={22} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <div>
              <label className="mb-2 block font-medium">Title</label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                placeholder="Bank Transfer"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Bank Name</label>

              <input
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Account Name</label>

              <input
                name="accountName"
                value={form.accountName}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Account Number</label>

              <input
                name="accountNumber"
                value={form.accountNumber}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Payment Link</label>

              <input
                name="paymentLink"
                value={form.paymentLink}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
                placeholder="https://paystack.com/pay/..."
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">QR Code URL</label>

              <input
                name="qrCode"
                value={form.qrCode}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Description</label>

              <textarea
                rows={4}
                name="description"
                value={form.description}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="active"
                checked={form.active}
                onChange={handleChange}
              />
              Active
            </label>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 border-t p-6">
            <button
              onClick={onClose}
              className="rounded-xl border px-6 py-3 font-semibold"
            >
              Cancel
            </button>

            <button
              disabled={loading}
              onClick={handleSubmit}
              className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : method ? "Update Method" : "Save Method"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodModal;
