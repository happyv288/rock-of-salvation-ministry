import { useMemo, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";
import toast from "react-hot-toast";

import { givingCategories } from "../data/givingCategories";
import BankTransferModal from "../components/BankTransferModal";
import USSDModal from "../components/USSDModal";

import {
  initializePaystack,
  initializeFlutterwave,
  getGivingMethods,
  type Giving,
} from "../services/giving.service";
import SEO from "../components/SEO";

const GiveCategory = () => {
  const { category } = useParams();

  const giving = useMemo(() => {
    return givingCategories.find((item) => item.slug === category);
  }, [category]);

  const [loading, setLoading] = useState(false);

  const [showBankModal, setShowBankModal] = useState(false);
  const [showUSSDModal, setShowUSSDModal] = useState(false);

  const [givingMethods, setGivingMethods] = useState<Giving[]>([]);
  useEffect(() => {
    const loadGivingMethods = async () => {
      try {
        const data = await getGivingMethods();
        console.log(data);
        console.log(
          givingMethods.map((m) => ({
            title: m.title,
            bank: m.bankName,
          })),
        );

        console.log("Giving methods:", data);

        setGivingMethods(data);
      } catch (error) {
        console.error("Failed to load giving methods", error);
      }
    };

    loadGivingMethods();
  }, []);

  console.log("All Giving Methods:", givingMethods);

  const bankMethod = givingMethods.find((method) => {
    console.log("Checking:", method.title);
    return method.title.trim().toLowerCase() === "bank transfer";
  });

  const ussdMethod = givingMethods.find((method) => {
    return method.title.trim().toLowerCase() === "ussd";
  });

  console.log("Bank Method Found:", bankMethod);
  console.log("USSD Method Found:", ussdMethod);

  console.log("Bank Method:", bankMethod);
  console.log("USSD Method:", ussdMethod);

  const [form, setForm] = useState({
    donor: "",
    email: "",
    phone: "",
    amount: "",
    anonymous: false,
    method: "Paystack",
  });

  if (!giving) {
    const bankMethod =
      givingMethods.find((method) => method.title === "Bank Transfer") ??
      givingMethods.find((method) => method.title === "USSD");

    givingMethods.find((method) => method.title === "USSD") ?? bankMethod;
    return (
      <section className="py-40 text-center">
        <h1 className="text-4xl font-bold text-slate-900">
          Giving Category Not Found
        </h1>

        <Link
          to="/give"
          className="mt-8 inline-flex rounded-xl bg-blue-700 px-6 py-3 text-white"
        >
          Back to Giving
        </Link>
      </section>
    );
  }

  const payload = {
    donor: form.donor,
    email: form.email,
    phone: form.phone,
    amount: Number(form.amount),
    category: giving.title,
    anonymous: form.anonymous,
    method: form.method,
  };

  const validate = () => {
    if (!form.donor.trim()) {
      toast.error("Please enter your name.");
      return false;
    }

    if (!form.email.trim()) {
      toast.error("Please enter your email.");
      return false;
    }

    if (!form.phone.trim()) {
      toast.error("Please enter your phone number.");
      return false;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      toast.error("Please enter a valid amount.");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      switch (form.method) {
        case "Paystack": {
          const res = await initializePaystack(payload);

          if (res.success && res.paymentUrl) {
            window.location.href = res.paymentUrl;
          } else {
            toast.error(res.message || "Unable to initialize Paystack.");
          }

          break;
        }

        case "Flutterwave": {
          const res = await initializeFlutterwave(payload);

          if (res.success && res.paymentUrl) {
            window.location.href = res.paymentUrl;
          } else {
            toast.error(res.message || "Unable to initialize Flutterwave.");
          }

          break;
        }

        case "Bank Transfer": {
          setShowBankModal(true);
          break;
        }

        case "USSD": {
          setShowUSSDModal(true);
          break;
        }

        default:
          toast.error("Please select a payment method.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <SEO
        title="Give Category"
        description="Support our ministry through giving. Your contribution helps us spread the Gospel and serve our community."
        url="/give"
      />
      <>
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-3xl px-6">
            <Link
              to="/give"
              className="mb-8 inline-flex items-center gap-2 text-blue-700 hover:text-blue-900"
            >
              <ArrowLeft size={18} />
              Back to Giving
            </Link>

            {/* Header */}
            <div
              className={`rounded-3xl bg-gradient-to-r ${giving.color} p-10 text-white`}
            >
              <h1 className="text-4xl font-bold md:text-5xl">{giving.title}</h1>

              <p className="mt-5 text-lg leading-8">{giving.description}</p>

              <div className="mt-8 rounded-2xl bg-white/15 p-6 backdrop-blur">
                <p className="italic">"{giving.verse}"</p>

                <p className="mt-3 font-semibold">{giving.scripture}</p>
              </div>
            </div>

            {/* Form */}
            <div className="mt-10 space-y-6 rounded-3xl bg-white p-8 shadow-xl">
              <input
                type="text"
                placeholder="Full Name"
                value={form.donor}
                onChange={(e) =>
                  setForm({
                    ...form,
                    donor: e.target.value,
                  })
                }
                className="w-full rounded-xl border p-4 focus:border-blue-600 focus:outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="w-full rounded-xl border p-4 focus:border-blue-600 focus:outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value,
                  })
                }
                className="w-full rounded-xl border p-4 focus:border-blue-600 focus:outline-none"
              />

              <input
                type="number"
                placeholder="Amount (₦)"
                value={form.amount}
                onChange={(e) =>
                  setForm({
                    ...form,
                    amount: e.target.value,
                  })
                }
                className="w-full rounded-xl border p-4 focus:border-blue-600 focus:outline-none"
              />

              <select
                value={form.method}
                onChange={(e) =>
                  setForm({
                    ...form,
                    method: e.target.value,
                  })
                }
                className="w-full rounded-xl border p-4 focus:border-blue-600 focus:outline-none"
              >
                <option value="Paystack">Paystack</option>
                <option value="Flutterwave">Flutterwave</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="USSD">USSD</option>
              </select>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={form.anonymous}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      anonymous: e.target.checked,
                    })
                  }
                />
                Give Anonymously
              </label>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className={`flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r ${giving.color} py-4 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70`}
              >
                <Heart size={18} />

                {loading ? "Processing..." : "Proceed to Give"}
              </button>
            </div>
          </div>
        </section>

        <BankTransferModal
          open={showBankModal}
          onClose={() => setShowBankModal(false)}
          payload={payload}
          bankName={ussdMethod?.bankName ?? ""}
          accountName={ussdMethod?.accountName ?? ""}
          accountNumber={ussdMethod?.accountNumber ?? ""}
          amount={Number(form.amount)}
          category={giving.title}
        />
        <USSDModal
          open={showUSSDModal}
          onClose={() => setShowUSSDModal(false)}
          payload={payload}
          amount={Number(form.amount)}
          category={giving.title}
          ussdCode={ussdMethod?.ussdCode ?? ""}
          bankName={ussdMethod?.bankName ?? ""}
          accountName={ussdMethod?.accountName ?? ""}
          accountNumber={ussdMethod?.accountNumber ?? ""}
        />
      </>
    </>
  );
};

export default GiveCategory;
