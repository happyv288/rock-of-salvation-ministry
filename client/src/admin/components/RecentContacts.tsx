import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Mail,
  Clock,
  Circle,
  ArrowRight,
} from "lucide-react";

import { getRecentContacts } from "../../services/contact.service";

type Contact = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  status?: string;
  createdAt: string;
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case "Unread":
      return "bg-red-100 text-red-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    case "Replied":
      return "bg-green-100 text-green-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
};

const RecentContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContacts = async () => {
      try {
        const data = await getRecentContacts();
        setContacts(data);
      } catch (error) {
        console.error("Failed to load contacts:", error);
      } finally {
        setLoading(false);
      }
    };

    loadContacts();
  }, []);

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        Loading recent contacts...
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Recent Contact Messages
          </h2>

          <p className="mt-1 text-slate-500">
            Latest enquiries received from visitors.
          </p>
        </div>

        <Link
          to="/admin/contacts"
          className="flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Contact List */}
      <div className="space-y-4">
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <div
              key={contact._id}
              className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:bg-slate-50"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                    <Mail size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {contact.subject}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {contact.name}
                    </p>

                    <p className="text-sm text-slate-400">
                      {contact.email}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                      <Clock size={15} />
                      {new Date(contact.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    contact.status || "Unread"
                  )}`}
                >
                  <Circle size={8} fill="currentColor" />
                  {contact.status || "Unread"}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed p-8 text-center text-slate-500">
            No contact messages yet.
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default RecentContacts;