import { X, Mail, Send } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import type { Contact } from "../../services/contact.service";
import { updateContactStatus } from "../../services/contact.service";

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
  contact: Contact | null;
  onMarkAsRead?: (id: string) => Promise<void> | void;
};

const ContactModal = ({
  open,
  onClose,
  contact,
  onMarkAsRead,
}: ContactModalProps) => {
  const [replying, setReplying] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [status, setStatus] = useState<Contact["status"]>("Unread");

  useEffect(() => {
    if (open && contact) {
      setReplying(false);
      setReplyMessage("");
      setStatus(contact.status);
    }
  }, [open, contact]);

  if (!open || !contact) return null;

  const handleReply = async () => {
    if (!replyMessage.trim()) return;

    try {
      console.log("Reply recipient:", contact.email);
      console.log("Reply subject:", `Re: ${contact.subject}`);
      console.log("Reply:", replyMessage);

      // When email is connected this will become the actual send

      await updateContactStatus(contact._id, "Replied");

      setStatus("Replied");

      toast.success("Reply recorded successfully.");

      setReplyMessage("");
      setReplying(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to update status.");
    }
  };

  const handleRead = async () => {
    if (!onMarkAsRead) return;

    await onMarkAsRead(contact._id);

    setStatus("Pending");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-2xl font-bold">Contact Message</h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          <div>
            <p className="text-sm font-semibold text-slate-500">Full Name</p>
            <p className="mt-1 text-lg font-semibold">{contact.name}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-500">
              Email Address
            </p>
            <p>{contact.email}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-500">Subject</p>
            <p>{contact.subject}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-500">
              Date Received
            </p>
            <p>{new Date(contact.createdAt).toLocaleString()}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-500">Status</p>

            <span
              className={`mt-2 inline-block rounded-full px-4 py-2 text-sm font-semibold
                ${
                  status === "Unread"
                    ? "bg-red-100 text-red-700"
                    : status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                }`}
            >
              {status}
            </span>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-slate-500">Message</p>

            <div className="rounded-xl bg-slate-50 p-5 leading-7">
              {contact.message}
            </div>
          </div>

          {replying && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <h3 className="text-lg font-bold">Reply to {contact.name}</h3>

              <p className="text-sm mt-1">To: {contact.email}</p>

              <p className="text-sm">Subject: Re: {contact.subject}</p>

              <textarea
                rows={6}
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                className="mt-4 w-full rounded-xl border p-4"
                placeholder="Write your reply..."
              />

              <div className="mt-5 flex justify-end gap-3">
                <button
                  onClick={() => {
                    setReplying(false);
                    setReplyMessage("");
                  }}
                  className="rounded-xl border px-6 py-3"
                >
                  Cancel
                </button>

                <button
                  onClick={handleReply}
                  disabled={!replyMessage.trim()}
                  className="flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-white disabled:opacity-50"
                >
                  <Send size={18} />
                  Send Reply
                </button>
              </div>
            </div>
          )}
        </div>

        {!replying && (
          <div className="flex flex-col-reverse gap-3 border-t px-6 py-5 sm:flex-row sm:justify-end">
            <button onClick={onClose} className="rounded-xl border px-6 py-3">
              Close
            </button>

            <button
              onClick={() => setReplying(true)}
              className="flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-white"
            >
              <Mail size={18} />
              Reply
            </button>

            {status === "Unread" && (
              <button
                onClick={handleRead}
                className="rounded-xl bg-green-600 px-6 py-3 text-white"
              >
                Mark as Read
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
