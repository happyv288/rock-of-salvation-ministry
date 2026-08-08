import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CreditCard,
  Landmark,
  Smartphone,
  Wallet,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const givingOptions = [
  {
    title: "Paystack",
    route: "/give/paystack",

    description:
      "Give securely using your Debit Card, Credit Card, Bank Transfer or USSD through Paystack.",
    icon: CreditCard,
    color: "from-emerald-500 to-green-600",
    button: "Give with Paystack",
  },
  {
    title: "Flutterwave",
    route: "/give/flutterwave",
    description:
      "Support the ministry from anywhere in the world using Flutterwave's secure payment gateway.",
    icon: Wallet,
    color: "from-amber-500 to-orange-600",
    button: "Give with Flutterwave",
  },
  {
    title: "Bank Transfer",
    route: "/give/bank-transfer",
    description:
      "Transfer directly into the ministry account using your mobile banking application or bank.",
    icon: Landmark,
    color: "from-blue-600 to-indigo-700",
    button: "View Bank Details",
  },
  {
    title: "USSD Giving",
    route: "/give/ussd",
    description:
      "Donate quickly using your bank's USSD service without an internet connection.",
    icon: Smartphone,
    color: "from-purple-600 to-pink-600",
    button: "View USSD Codes",
  },
];

const GivingOptions = () => {
  return (
    <section id="giving-options" className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            <ShieldCheck size={18} />
            Safe & Secure Giving
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Choose Your Preferred Giving Method
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Giving should be simple, secure and convenient. Choose the option
            that works best for you.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {givingOptions.map((option, index) => {
            const Icon = option.icon;

            return (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                }}
                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:shadow-2xl"
              >
                {/* Top */}
                <div
                  className={`bg-gradient-to-r ${option.color} p-8 text-white`}
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                    <Icon size={38} />
                  </div>

                  <h3 className="mt-8 text-3xl font-bold">{option.title}</h3>
                </div>

                {/* Body */}
                <div className="p-8">
                  <p className="leading-8 text-slate-600">
                    {option.description}
                  </p>

                  <Link
                    to={option.route}
                    className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-700 py-4 font-semibold text-white transition hover:bg-blue-800"
                  >
                    {option.button}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 p-10 text-white shadow-2xl"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-3xl font-bold">
                Every Gift Makes an Eternal Impact
              </h3>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Your generosity helps us preach the Gospel, disciple believers,
                support missions, care for families, empower young people and
                expand the Kingdom of God across the world.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">
                <h4 className="text-3xl font-bold">100%</h4>

                <p className="mt-2 text-blue-100">Secure Giving</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">
                <h4 className="text-3xl font-bold">24/7</h4>

                <p className="mt-2 text-blue-100">Online Donations</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">
                <h4 className="text-3xl font-bold">Global</h4>

                <p className="mt-2 text-blue-100">Giving Access</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">
                <h4 className="text-3xl font-bold">Trusted</h4>

                <p className="mt-2 text-blue-100">Payment Partners</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GivingOptions;
