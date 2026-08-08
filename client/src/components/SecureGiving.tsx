import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  CreditCard,
  Globe,
  MailCheck,
  Smartphone,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "256-bit SSL Encryption",
    description:
      "Every online transaction is protected using industry-standard SSL encryption.",
  },
  {
    icon: CreditCard,
    title: "Trusted Payment Gateways",
    description:
      "Payments are processed through trusted providers like Paystack and Flutterwave.",
  },
  {
    icon: Globe,
    title: "Worldwide Giving",
    description:
      "Members and partners can securely support the ministry from anywhere in the world.",
  },
  {
    icon: MailCheck,
    title: "Instant Confirmation",
    description:
      "Receive confirmation after your donation has been successfully processed.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description:
      "Give securely from your smartphone, tablet, or computer at any time.",
  },
  {
    icon: BadgeCheck,
    title: "Protected Information",
    description:
      "Your personal information is handled securely and never shared with third parties.",
  },
];

const SecureGiving = () => {
  return (
    <section className="bg-white py-24 lg:py-32">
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
            Your Security Matters
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Give with Complete Confidence
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We are committed to providing a safe and secure giving experience.
            Every donation is protected using trusted payment technology so you
            can give with confidence.
          </p>
        </motion.div>

        {/* Security Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {securityFeatures.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-blue-200 hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-700 text-white">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white shadow-2xl"
        >
          <div className="grid items-center gap-12 p-10 lg:grid-cols-2 lg:p-16">
            {/* Left */}
            <div>
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10">
                <ShieldCheck size={42} />
              </div>

              <h3 className="mt-8 text-4xl font-bold">
                Trusted Giving Platform
              </h3>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Every donation helps us spread the Gospel, support missions,
                empower communities, and raise disciples. We ensure that every
                contribution is handled with integrity, transparency, and
                security.
              </p>
            </div>

            {/* Right */}
            <div className="space-y-5">
              {[
                "SSL Encrypted Transactions",
                "Secure Payment Processing",
                "Protected Personal Information",
                "Available Worldwide",
                "Fast Payment Confirmation",
                "Trusted Financial Practices",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 backdrop-blur"
                >
                  <CheckCircle2 className="text-green-300" size={24} />

                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Assurance */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-4xl rounded-3xl bg-slate-50 p-10 text-center"
        >
          <ShieldCheck className="mx-auto text-blue-700" size={52} />

          <h3 className="mt-6 text-3xl font-bold text-slate-900">
            Your Trust Means Everything to Us
          </h3>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Rock of Salvation Worldwide Ministry is committed to financial
            accountability, transparency, and biblical stewardship. We value
            every gift and use it prayerfully to advance God's Kingdom.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SecureGiving;
