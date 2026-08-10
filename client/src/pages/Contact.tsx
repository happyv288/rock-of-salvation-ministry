import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Clock,
  Phone,
  Send,
  HeartHandshake,
} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import toast from "react-hot-toast";

import { useSettings } from "../context/SettingsContext";
import api from "../api/axois";
import SEO from "../components/SEO";

const Contact = () => {
  const { settings } = useSettings();

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.post("/contacts", form);

      toast.success("Message sent successfully.");

      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  const socials = [
    {
      icon: <FaFacebook />,
      link: settings?.facebook || "#",
    },
    {
      icon: <FaInstagram />,
      link: settings?.instagram || "#",
    },
    {
      icon: <FaTiktok />,
      link: settings?.tiktok || "#",
    },
    {
      icon: <FaYoutube />,
      link: settings?.youtube || "#",
    },
  ];

  return (
       <>
          <SEO
      title="Contact Us"
      description="Get in touch with Rock of Salvation Worldwide Ministry. We'd love to hear from you."
      url="/contact"
    />
    <motion.main
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-slate-50 py-20"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Hero */}

        <div className="mb-16 text-center">
          <HeartHandshake className="mx-auto h-16 w-16 text-blue-700" />

          <h1 className="mt-5 text-5xl font-bold text-slate-900">
            We'd Love to Hear From You
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Whether you have questions, prayer requests, or would like to
            worship with us, our team is ready to assist you.
          </p>

          <p className="mx-auto mt-6 max-w-2xl rounded-2xl bg-blue-50 px-6 py-4 italic text-blue-800">
            "Cast all your anxiety on Him because He cares for you."
            <br />
            <span className="font-semibold">
              — 1 Peter 5:7
            </span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Contact Info */}

          <div className="space-y-6">

            {[
              {
                icon: <MapPin size={28} />,
                title: "Church Address",
                value: settings?.address,
                link: settings?.address
                  ? `https://maps.google.com/?q=${encodeURIComponent(
                      settings.address,
                    )}`
                  : "#",
              },
              {
                icon: <Phone size={28} />,
                title: "Phone",
                value: settings?.phone,
                link: settings?.phone
                  ? `tel:${settings.phone}`
                  : "#",
              },
              {
                icon: <Mail size={28} />,
                title: "Email",
                value: settings?.email,
                link: settings?.email
                  ? `mailto:${settings.email}`
                  : "#",
              },
            ].map((item) => (
              <motion.a
                whileHover={{ y: -5 }}
                key={item.title}
                href={item.link}
                target={
                  item.title === "Church Address"
                    ? "_blank"
                    : undefined
                }
                rel="noreferrer"
                className="flex items-start gap-5 rounded-3xl bg-white p-6 shadow-lg transition hover:shadow-xl"
              >
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-slate-600">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}

            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-3xl bg-white p-6 shadow-lg"
            >
              <div className="mb-4 flex items-center gap-4">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  <Clock size={28} />
                </div>

                <h3 className="text-xl font-bold">
                  Service Times
                </h3>
              </div>

              <ul className="space-y-2 text-slate-600">
                <li>Sunday Worship — 7:00 AM - 11:00 AM</li>
                <li>Monday Facebook Live — 7:00 AM</li>
                <li>Friday TikTok Live — 8:00 PM</li>
                <li>Victory Night — Last Friday | 11:00 PM</li>
              </ul>
            </motion.div>

            <div>
              <h3 className="mb-5 text-xl font-bold">
                Follow Us
              </h3>

              <div className="flex gap-4">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-xl text-white transition hover:scale-110 hover:bg-blue-800"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}

          <div className="rounded-3xl border border-blue-100 bg-white p-10 shadow-2xl">

            <h2 className="mb-8 text-3xl font-bold">
              Send Us a Message
            </h2>

            {submitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-6 rounded-xl border border-green-200 bg-green-50 p-5 text-green-700"
              >
                Thank you for contacting us. We'll get back to you as soon as possible.
              </motion.div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="w-full rounded-xl border border-slate-300 p-4 transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100 outline-none"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full rounded-xl border border-slate-300 p-4 transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100 outline-none"
              />

              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full rounded-xl border border-slate-300 p-4 transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100 outline-none"
              />

              <textarea
                rows={6}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
                className="w-full rounded-xl border border-slate-300 p-4 transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100 outline-none"
              />

              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                Your information will only be used to respond to your enquiry.
              </div>

              <button
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Send size={20} />

                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.main>
    </>
  );
};

export default Contact;