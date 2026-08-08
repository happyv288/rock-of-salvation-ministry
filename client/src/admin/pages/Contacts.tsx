import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axois";

import ContactModal from "../components/ContactModal";

import {
  getContacts,
  deleteContact,
  type Contact,
  updateContactStatus,
} from "../../services/contact.service";

const Contacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadContacts = async () => {
    try {
      setLoading(true);

      const data = await getContacts();

      setContacts(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load contact messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleMarkAsRead = async (id: string) => {
    const loadingToast = toast.loading("Marking message as read...");

    try {
      await api.put(`/contacts/${id}/read`);

      toast.dismiss(loadingToast);
      toast.success("Message marked as read.");

      setOpen(false);
      setSelectedContact(null);

      await loadContacts();
    } catch (error) {
      console.error(error);

      toast.dismiss(loadingToast);
      toast.error("Failed to mark message as read.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this contact message?")) return;

    const loadingToast = toast.loading("Deleting message...");

    try {
      await deleteContact(id);

      setContacts((prev) => prev.filter((item) => item._id !== id));

      toast.dismiss(loadingToast);
      toast.success("Contact message deleted successfully.");
    } catch (error) {
      console.error(error);

      toast.dismiss(loadingToast);
      toast.error("Failed to delete contact message.");
    }
  };

  const handleModalClose = () => {
    setOpen(false);
    setSelectedContact(null);

    // Refresh contacts so status changes appear immediately
    loadContacts();
  };

  if (loading) {
    return <div className="py-20 text-center text-slate-500">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
          Contact Messages
        </h1>

        <p className="mt-2 text-slate-500">
          Manage messages submitted through the website.
        </p>
      </div>

      {/* Messages table */}
      <div className="overflow-x-auto rounded-2xl bg-white shadow-lg">
        <table className="min-w-[900px] w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Subject</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {contacts.map((contact) => (
              <tr key={contact._id} className="border-t hover:bg-slate-50">
                <td className="px-6 py-4">{contact.name}</td>

                <td className="px-6 py-4">{contact.email}</td>

                <td className="px-6 py-4">{contact.subject}</td>

                <td className="px-6 py-4">
                  {new Date(contact.createdAt).toLocaleDateString()}
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <select
                    value={contact.status}
                    onChange={async (e) => {
                      const status = e.target.value as Contact["status"];

                      try {
                        await updateContactStatus(contact._id, status);

                        setContacts((prev) =>
                          prev.map((item) =>
                            item._id === contact._id
                              ? { ...item, status }
                              : item,
                          ),
                        );

                        toast.success("Contact status updated.");
                      } catch (error) {
                        console.error(error);
                        toast.error("Failed to update contact status.");
                      }
                    }}
                    className={`rounded-full px-3 py-1 text-sm font-medium
    ${
      contact.status === "Unread"
        ? "bg-red-100 text-red-700"
        : contact.status === "Pending"
          ? "bg-yellow-100 text-yellow-700"
          : "bg-green-100 text-green-700"
    }`}
                  >
                    <option value="Unread">Unread</option>
                    <option value="Pending">Pending</option>
                    <option value="Replied">Replied</option>
                  </select>
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedContact(contact);
                        setOpen(true);
                      }}
                      className="rounded-lg bg-blue-700 p-2 text-white hover:bg-blue-800"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(contact._id)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {contacts.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-500">
                  No contact messages found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Contact modal */}
      <ContactModal
        open={open}
        contact={selectedContact}
        onClose={() => {
          setOpen(false);
          setSelectedContact(null);
        }}
        onMarkAsRead={handleMarkAsRead}
      />
    </div>
  );
};

export default Contacts;
