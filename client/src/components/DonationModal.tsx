import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, CreditCard, Landmark, Smartphone } from "lucide-react";
import toast from "react-hot-toast";
import BankTransferModal from "../components/BankTransferModal";
import {
  initializePaystack,
  initializeFlutterwave,
  createBankTransferDonation,
  createUSSDDonation,
  type DonationPayload,
} from "../services/giving.service";

type Category = {
  title: string;
  color: string;
  scripture?: string;
  verse?: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  category: Category | null;
};

const DonationModal = ({ open, onClose, category }: Props) => {
  const [form, setForm] = useState({
    donor: "",
    email: "",
    phone: "",
    amount: "",
    anonymous: false,
    method: "Paystack",
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  if (!open || !category) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const [loading, setLoading] = useState(false);
  const [openBankTransfer, setOpenBankTransfer] = useState(false);

  const donationPayload: DonationPayload = {
    donor: form.donor,
    email: form.email,
    phone: form.phone,
    amount: Number(form.amount),
    category: category.title,
    anonymous: form.anonymous,
    method: form.method,
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      // Basic validation
      if (!form.donor || !form.email || !form.phone || !form.amount) {
        toast.error("Please fill in all required fields.");
        return;
      }

      switch (form.method) {
        case "Paystack": {
          const res = await initializePaystack(donationPayload);

          if (res.success) {
            window.location.href = res.paymentUrl;
          } else {
            toast.error(res.message);
          }

          break;
        }

        case "Flutterwave": {
          const res = await initializeFlutterwave(donationPayload);

          if (res.success && res.paymentUrl) {
            window.location.href = res.paymentUrl;
          } else {
            toast.error(res.message || "Flutterwave is not available.");
          }

          break;
        }

        case "Bank Transfer": {
          await createBankTransferDonation(donationPayload);

          setOpenBankTransfer(true);

          break;
        }

        case "USSD": {
          await createUSSDDonation(donationPayload);

          toast.success(
            "Donation recorded. Please complete your USSD payment.",
          );

          // We'll replace this later with a USSD modal.
          onClose();

          break;
        }

        default:
          toast.error("Please select a payment method.");
      }
    } catch (error) {
      console.error(error);

      toast.error("Unable to process donation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 40,
          }}
          transition={{
            duration: 0.3,
          }}
          className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        >
          {/* Header */}

          <div className={`bg-gradient-to-r ${category.color} p-8 text-white`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/80">Giving Category</p>

                <h2 className="mt-2 text-4xl font-bold">{category.title}</h2>

                {category.scripture && (
                  <div className="mt-5 rounded-xl bg-white/15 p-4">
                    <p className="italic">"{category.verse}"</p>

                    <p className="mt-2 text-sm font-semibold">
                      {category.scripture}
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={onClose}
                className="rounded-xl bg-white/20 p-2 transition hover:bg-white/30"
              >
                <X />
              </button>
            </div>
          </div>

          {/* Body */}

          <div className="space-y-6 p-8">
            <div>
              <label className="mb-2 block font-semibold">Full Name</label>

              <input
                name="donor"
                value={form.donor}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">Email</label>

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Phone</label>

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block font-semibold">Amount (₦)</label>

              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <input
                type="checkbox"
                name="anonymous"
                checked={form.anonymous}
                onChange={handleChange}
              />
              Give Anonymously
            </label>

            {/* Payment */}

            <div>
              <h3 className="mb-4 text-xl font-bold">Payment Method</h3>

              <div className="grid gap-4">
                <label className="flex cursor-pointer items-center gap-4 rounded-2xl border p-4 hover:border-blue-600">
                  <input
                    type="radio"
                    name="method"
                    value="Paystack"
                    checked={form.method === "Paystack"}
                    onChange={handleChange}
                  />
                  <CreditCard />
                  Paystack
                </label>

                <label className="flex cursor-pointer items-center gap-4 rounded-2xl border p-4 hover:border-blue-600">
                  <input
                    type="radio"
                    name="method"
                    value="Flutterwave"
                    checked={form.method === "Flutterwave"}
                    onChange={handleChange}
                  />
                  <CreditCard />
                  Flutterwave
                </label>

                <label className="flex cursor-pointer items-center gap-4 rounded-2xl border p-4 hover:border-blue-600">
                  <input
                    type="radio"
                    name="method"
                    value="Bank Transfer"
                    checked={form.method === "Bank Transfer"}
                    onChange={handleChange}
                  />
                  <Landmark />
                  Bank Transfer
                </label>

                <label className="flex cursor-pointer items-center gap-4 rounded-2xl border p-4 hover:border-blue-600">
                  <input
                    type="radio"
                    name="method"
                    value="USSD"
                    checked={form.method === "USSD"}
                    onChange={handleChange}
                  />
                  <Smartphone />
                  USSD
                </label>
              </div>
            </div>
          </div>

          {/* Footer */}

          <div className="flex flex-col gap-3 border-t p-8 sm:flex-row sm:justify-end">
            <button
              onClick={onClose}
              className="rounded-xl border px-6 py-3 font-semibold"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`rounded-xl bg-gradient-to-r ${category.color} px-8 py-3 font-semibold text-white shadow-lg transition hover:scale-105`}
            >
              <span className="flex items-center gap-2">
                <Heart size={18} />
                {loading ? "Processing..." : "Proceed to Give"}
              </span>
            </button>
          </div>
        </motion.div>
        <BankTransferModal
          open={openBankTransfer}
          onClose={() => {
            setOpenBankTransfer(false);
            onClose();
          }}
          payload={donationPayload}
          bankName="Access Bank"
          accountName="Rock of Salvation Worldwide Ministry"
          accountNumber="0123456789"
          amount={Number(form.amount)}
          category={category.title}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default DonationModal;
