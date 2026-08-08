import { X } from "lucide-react";
import { useState, useEffect, type ChangeEvent } from "react";

import {
  createGivingMethod,
  updateGivingMethod,
  type Giving,
} from "../../services/giving.service";

type GivingModalProps = {
  open: boolean;
  onClose: () => void;
  giving: Giving | null;
  refresh: () => Promise<void>;
};

const providers = [
  "Bank Transfer",
  "Paystack",
  "Flutterwave",
  "Stripe",
  "PayPal",
  "USSD",
  "QR Code",
];

const GivingModal = ({ open, onClose, giving, refresh }: GivingModalProps) => {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    bankName: "",
    ussdCode: "",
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
    if (giving) {
      setForm({
        title: giving.title,
        bankName: giving.bankName,
        ussdCode: giving.ussdCode || "",
        accountName: giving.accountName,
        accountNumber: giving.accountNumber,
        paymentLink: giving.paymentLink || "",
        qrCode: giving.qrCode || "",
        description: giving.description || "",
        active: giving.active,
      });
    } else {
      setForm({
        title: "",
        bankName: "",
        ussdCode: "",
        accountName: "",
        accountNumber: "",
        paymentLink: "",
        qrCode: "",
        description: "",
        active: true,
      });
    }
  }, [giving]);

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

      if (giving) {
        await updateGivingMethod(giving._id, form);
      } else {
        await createGivingMethod(form);
      }

      await refresh();
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="flex max-h-screen w-full max-w-2xl flex-col rounded-2xl bg-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b p-6">
          <h2 className="text-xl font-bold">
            {giving ? "Update Payment Method" : "Add Payment Method"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Payment Method</label>

              <select
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3"
              >
                <option value="">Select Method</option>

                {providers.map((provider) => (
                  <option key={provider} value={provider}>
                    {provider}
                  </option>
                ))}
              </select>
            </div>

            {/* Bank Name */}
            <div>
              <label className="mb-2 block font-medium">Bank Name</label>

              <input
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
                placeholder="Access Bank"
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            {/* USSD Code */}
            <div>
              <label className="mb-2 block font-medium">USSD Code</label>

              <input
                name="ussdCode"
                value={form.ussdCode}
                onChange={handleChange}
                placeholder="*737#"
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            {/* Account Name */}
            <div>
              <label className="mb-2 block font-medium">Account Name</label>

              <input
                name="accountName"
                value={form.accountName}
                onChange={handleChange}
                placeholder="Rock of Salvation Worldwide Ministry"
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Account Name</label>

              <input
                name="accountName"
                value={form.accountName}
                onChange={handleChange}
                placeholder="Rock of Salvation Worldwide Ministry"
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Account Number</label>

              <input
                name="accountNumber"
                value={form.accountNumber}
                onChange={handleChange}
                placeholder="0123456789"
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block font-medium">Payment Link</label>

              <input
                name="paymentLink"
                value={form.paymentLink}
                onChange={handleChange}
                placeholder="https://paystack.com/pay/church"
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block font-medium">QR Code URL</label>

              <input
                name="qrCode"
                value={form.qrCode}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full rounded-xl border px-4 py-3"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block font-medium">Description</label>

            <textarea
              rows={5}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Optional description..."
              className="w-full rounded-xl border px-4 py-3"
            />
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6">
            <h3 className="mb-4 font-semibold">Method Settings</h3>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="active"
                checked={form.active}
                onChange={handleChange}
              />
              Enable this payment method
            </label>
          </div>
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
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Saving..." : giving ? "Update Method" : "Save Method"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GivingModal;
