import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle, Search, Star, Trash2, XCircle } from "lucide-react";

import {
  approveTestimony,
  declineTestimony,
  deleteTestimony,
  getAdminTestimonies,
  updateTestimony,
  type Testimony,
} from "../../services/testimony.service";

const AdminTestimonies = () => {
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [testimonies, setTestimonies] = useState<Testimony[]>([]);

  const handleDecline = async (id: string) => {
    try {
      await declineTestimony(id);

      toast.success("Testimony declined successfully.");

      loadTestimonies();
    } catch (error) {
      console.error(error);

      toast.error("Failed to decline testimony.");
    }
  };
  const handleStatusChange = async (
    testimony: Testimony,
    status: "pending" | "approved" | "declined",
  ) => {
    try {
      await updateTestimony(testimony._id!, {
        status,
      });

      toast.success("Status updated successfully.");

      loadTestimonies();
    } catch (error) {
      console.error(error);

      toast.error("Failed to update status.");
    }
  };
  /* ==========================
      LOAD TESTIMONIES
  ========================== */

  const loadTestimonies = async () => {
    try {
      const data = await getAdminTestimonies();

      setTestimonies(data);
    } catch (error) {
      console.error(error);

      toast.error("Failed to load testimonies.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonies();
  }, []);

  /* ==========================
      SEARCH
  ========================== */

  const filteredTestimonies = useMemo(() => {
    return testimonies.filter((item) =>
      `${item.fullName} ${item.title} ${item.category}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [search, testimonies]);
  /* ==========================
      APPROVE
  ========================== */

  const handleApprove = async (id: string) => {
    try {
      await approveTestimony(id);

      toast.success("Testimony approved successfully.");

      loadTestimonies();
    } catch (error) {
      console.error(error);

      toast.error("Failed to approve testimony.");
    }
  };

  /* ==========================
      FEATURE / UNFEATURE
  ========================== */

  const handleFeature = async (testimony: Testimony) => {
    try {
      await updateTestimony(testimony._id!, {
        featured: !testimony.featured,
      });

      toast.success(
        testimony.featured ? "Removed from featured." : "Marked as featured.",
      );

      loadTestimonies();
    } catch (error) {
      console.error(error);

      toast.error("Unable to update testimony.");
    }
  };

  /* ==========================
      DELETE
  ========================== */

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Delete this testimony?");

    if (!confirmed) return;

    try {
      await deleteTestimony(id);

      toast.success("Testimony deleted.");

      loadTestimonies();
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete testimony.");
    }
  };

  /* ==========================
      LOADING
  ========================== */

  if (loading) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-semibold text-slate-700">
          Loading testimonies...
        </h2>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Testimonies</h1>

          <p className="mt-2 text-slate-600">
            Review, approve and manage church testimonies.
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search testimony..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Title</th>
              <th className="px-6 py-4 text-left">Category</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Featured</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredTestimonies.map((testimony) => (
              <tr key={testimony._id} className="border-t hover:bg-slate-50">
                {/* Name */}
                <td className="px-6 py-5 font-semibold text-slate-800">
                  {testimony.fullName}
                </td>

                {/* Title */}
                <td className="px-6 py-5">{testimony.title}</td>

                {/* Category */}
                <td className="px-6 py-5">{testimony.category}</td>

                {/* Status */}
                <td className="px-6 py-5 text-center">
                  <select
                    value={testimony.status}
                    onChange={(e) =>
                      handleStatusChange(
                        testimony,
                        e.target.value as "pending" | "approved" | "declined",
                      )
                    }
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold outline-none ${
                      testimony.status === "approved"
                        ? "border-green-300 bg-green-50 text-green-700"
                        : testimony.status === "declined"
                          ? "border-red-300 bg-red-50 text-red-700"
                          : "border-yellow-300 bg-yellow-50 text-yellow-700"
                    }`}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="declined">Declined</option>
                  </select>
                </td>

                {/* Featured */}
                <td className="px-6 py-5 text-center">
                  {testimony.featured ? (
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                      Featured
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center gap-3">
                    {testimony.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleApprove(testimony._id!)}
                          className="rounded-lg bg-green-600 p-2 text-white transition hover:bg-green-700"
                          title="Approve"
                        >
                          <CheckCircle size={18} />
                        </button>

                        <button
                          onClick={() => handleDecline(testimony._id!)}
                          className="rounded-lg bg-red-600 p-2 text-white transition hover:bg-red-700"
                          title="Decline"
                        >
                          <XCircle size={18} />
                        </button>
                      </>
                    )}

                    <button
                      onClick={() => handleFeature(testimony)}
                      className={`rounded-lg p-2 text-white transition ${
                        testimony.featured
                          ? "bg-yellow-500 hover:bg-yellow-600"
                          : "bg-slate-500 hover:bg-slate-600"
                      }`}
                      title="Feature Testimony"
                    >
                      <Star size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(testimony._id!)}
                      className="rounded-lg bg-red-700 p-2 text-white transition hover:bg-red-800"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredTestimonies.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center">
                  <h3 className="text-2xl font-bold text-slate-700">
                    No Testimonies Found
                  </h3>

                  <p className="mt-3 text-slate-500">
                    There are no testimonies matching your search.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminTestimonies;
