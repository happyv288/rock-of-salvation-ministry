import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Is online giving secure?",
    answer:
      "Yes. Every online donation is processed through trusted and encrypted payment gateways, ensuring that your personal and financial information remains secure.",
  },
  {
    question: "Can I give from outside Nigeria?",
    answer:
      "Absolutely. Our online giving platforms support international donations, allowing partners and members around the world to support the ministry.",
  },
  {
    question: "What giving methods are available?",
    answer:
      "You can give via Bank Transfer, Paystack, Flutterwave, Debit/Credit Card, USSD, and other payment methods configured by the ministry.",
  },
  {
    question: "Can I choose what my donation is for?",
    answer:
      "Yes. You can give towards Tithes, Offerings, Missions, Building Projects, Thanksgiving, First Fruits, Partnership, or any other ministry initiative.",
  },
  {
    question: "Will I receive confirmation after giving?",
    answer:
      "Yes. Once your payment is completed successfully, you'll receive a confirmation from the payment provider. Additional receipts can also be configured by the church.",
  },
  {
    question: "Can I make recurring donations?",
    answer:
      "Yes. Depending on the payment gateway used, recurring giving can be enabled so you can support the ministry automatically.",
  },
];

const GiveFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            <HelpCircle size={18} />
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Have Questions About Giving?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            We've answered some of the most common questions about online
            giving. If you need further assistance, please contact the church
            office.
          </p>
        </motion.div>

        {/* FAQ */}
        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg"
              >
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between px-8 py-6 text-left transition hover:bg-slate-50"
                >
                  <h3 className="pr-6 text-lg font-semibold text-slate-900 md:text-xl">
                    {faq.question}
                  </h3>

                  <motion.div
                    animate={{
                      rotate: isOpen ? 180 : 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <ChevronDown
                      size={26}
                      className="text-blue-700"
                    />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-100 px-8 pb-8 pt-6">
                        <p className="leading-8 text-slate-600">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 p-10 text-center text-white shadow-2xl"
        >
          <HelpCircle
            className="mx-auto"
            size={48}
          />

          <h3 className="mt-6 text-3xl font-bold">
            Still Have Questions?
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Our finance and administration team will be happy to assist you with
            any questions regarding giving, donations, partnerships, or payment
            options.
          </p>

          <a
            href="/contact"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GiveFAQ;