import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

import PrayerRequestModal from "../components/PrayerRequestModal";
import toast from "react-hot-toast";

import {
  getPrayers,
  deletePrayer,
  updatePrayer,
  type Prayer,
} from "../../services/prayer.service";

const PrayerRequests = () => {
  const [requests, setRequests] = useState<Prayer[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<Prayer | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchPrayers();
  }, []);

  const fetchPrayers = async () => {
    try {
      const data = await getPrayers();
      setRequests(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load prayer requests.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this prayer request?")) return;

    try {
      await deletePrayer(id);

      setRequests((prev) => prev.filter((item) => item._id !== id));

      toast.success("Prayer request deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete prayer request.");
    }
  };

  const handleStatusChange = async (
    id: string,
    status: "Pending" | "Praying" | "Answered",
  ) => {
    try {
      const updated = await updatePrayer(id, status);

      setRequests((prev) =>
        prev.map((item) => (item._id === id ? updated : item)),
      );

      toast.success(`Status updated to ${status}.`);
    } catch (error) {
      console.error(error);
      toast.error("Failed to update prayer status.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
          Prayer Requests
        </h1>

        <p className="mt-2 text-slate-500">Manage submitted prayer requests.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white shadow-lg">
        <table className="min-w-[900px] w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request._id} className="border-t">
                <td className="px-6 py-4">
                  {request.anonymous ? "Anonymous" : request.name}
                </td>

                <td className="px-6 py-4">
                  {request.anonymous ? "-" : request.email}
                </td>

                <td className="px-6 py-4">
                  {new Date(request.createdAt!).toLocaleDateString()}
                </td>

                <td className="px-6 py-4">
                  <select
                    value={request.status}
                    onChange={(e) =>
                      handleStatusChange(
                        request._id!,
                        e.target.value as "Pending" | "Praying" | "Answered",
                      )
                    }
                    className="rounded-lg border px-3 py-2"
                  >
                    <option>Pending</option>
                    <option>Praying</option>
                    <option>Answered</option>
                  </select>
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedRequest(request);
                        setOpen(true);
                      }}
                      className="rounded-lg bg-blue-700 p-2 text-white hover:bg-blue-800"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(request._id!)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PrayerRequestModal
        open={open}
        request={selectedRequest}
        onClose={() => setOpen(false)}
      />
    </div>
  );
};

export default PrayerRequests;
