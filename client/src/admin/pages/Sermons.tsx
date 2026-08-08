import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import AddSermonModal from "../components/AddSermonModal";

import {
  getSermons,
  createSermon,
  updateSermon,
  deleteSermon,
  type Sermon,
} from "../../services/sermon.service";

const Sermons = () => {
  const [open, setOpen] = useState(false);

  const [mode, setMode] = useState<"add" | "edit">("add");

  const [sermons, setSermons] = useState<Sermon[]>([]);

  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);

  const [loading, setLoading] = useState(true);

  /* =========================
     FETCH SERMONS
  ========================= */

  const fetchSermons = async () => {
    try {
      setLoading(true);

      const data = await getSermons();

      setSermons(data);
    } catch (error) {
      console.error("Failed to fetch sermons:", error);

      toast.error("Failed to load sermons.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSermons();
  }, []);

  /* =========================
     SAVE SERMON
  ========================= */

  const handleSave = async (sermon: Partial<Sermon>) => {
    try {
      if (mode === "add") {
        await createSermon(sermon);

        toast.success("Sermon created successfully!");
      } else {
        if (!selectedSermon?._id) {
          toast.error("Sermon ID is missing.");
          return;
        }

        await updateSermon(selectedSermon._id, sermon);

        toast.success("Sermon updated successfully!");
      }

      await fetchSermons();

      setOpen(false);
      setSelectedSermon(null);
    } catch (error) {
      console.error("Failed to save sermon:", error);

      toast.error("Failed to save sermon.");
    }
  };

  /* =========================
     DELETE SERMON
  ========================= */

  const handleDelete = async (id?: string) => {
    if (!id) {
      toast.error("Sermon ID is missing.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this sermon?",
    );

    if (!confirmed) return;

    try {
      await deleteSermon(id);

      toast.success("Sermon deleted successfully!");

      await fetchSermons();
    } catch (error) {
      console.error("Failed to delete sermon:", error);

      toast.error("Failed to delete sermon.");
    }
  };

  /* =========================
     OPEN ADD MODAL
  ========================= */

  const handleAdd = () => {
    setMode("add");
    setSelectedSermon(null);
    setOpen(true);
  };

  /* =========================
     OPEN EDIT MODAL
  ========================= */

  const handleEdit = (sermon: Sermon) => {
    setMode("edit");
    setSelectedSermon(sermon);
    setOpen(true);
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-slate-500">Loading sermons...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-4xl">
            Sermons
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage church sermons, videos and messages.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
        >
          <Plus size={20} />

          Add Sermon
        </button>
      </div>

      {/* =========================
          EMPTY STATE
      ========================= */}

      {sermons.length === 0 ? (
        <div className="rounded-xl bg-white p-8 text-center shadow">
          <p className="text-slate-500">No sermons found.</p>
        </div>
      ) : (
        <>
          {/* =========================
              MOBILE
          ========================= */}

          <div className="space-y-5 md:hidden">
            {sermons.map((sermon) => (
              <div
                key={sermon._id || sermon.title}
                className="rounded-2xl bg-white p-4 shadow-md"
              >
                {/* Image */}

                <img
                  src={
                    sermon.image ||
                    "https://placehold.co/600x350?text=Sermon"
                  }
                  alt={sermon.title}
                  className="h-44 w-full rounded-xl object-cover"
                />

                {/* Information */}

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {sermon.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  <strong>Speaker:</strong> {sermon.speaker}
                </p>

                <p className="text-sm text-slate-600">
                  <strong>Category:</strong> {sermon.category}
                </p>

                <p className="text-sm text-slate-600">
                  <strong>Date:</strong>{" "}
                  {sermon.sermonDate
                    ? new Date(sermon.sermonDate).toLocaleDateString()
                    : "No date"}
                </p>

                {/* Video status */}

                <div className="mt-3">
                  {sermon.videoUrl ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Direct Video
                    </span>
                  ) : sermon.youtubeUrl ? (
                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                      YouTube
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                      No Video
                    </span>
                  )}
                </div>

                {/* Actions */}

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(sermon)}
                    className="flex-1 rounded-lg bg-green-600 py-2 text-white hover:bg-green-700"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(sermon._id)}
                    className="flex-1 rounded-lg bg-red-600 py-2 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* =========================
              DESKTOP
          ========================= */}

          <div className="hidden overflow-x-auto rounded-2xl bg-white shadow-lg md:block">
            <table className="w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left">Image</th>

                  <th className="px-6 py-4 text-left">Title</th>

                  <th className="px-6 py-4 text-left">Speaker</th>

                  <th className="px-6 py-4 text-left">Category</th>

                  <th className="px-6 py-4 text-left">Date</th>

                  <th className="px-6 py-4 text-left">Video</th>

                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {sermons.map((sermon) => (
                  <tr
                    key={sermon._id || sermon.title}
                    className="border-t hover:bg-slate-50"
                  >
                    {/* Image */}

                    <td className="px-6 py-4">
                      <img
                        src={
                          sermon.image ||
                          "https://placehold.co/150x100?text=Sermon"
                        }
                        alt={sermon.title}
                        className="h-16 w-24 rounded-lg object-cover"
                      />
                    </td>

                    {/* Title */}

                    <td className="px-6 py-4 font-medium">
                      {sermon.title}
                    </td>

                    {/* Speaker */}

                    <td className="px-6 py-4">
                      {sermon.speaker}
                    </td>

                    {/* Category */}

                    <td className="px-6 py-4">
                      {sermon.category}
                    </td>

                    {/* Date */}

                    <td className="px-6 py-4">
                      {sermon.sermonDate
                        ? new Date(
                            sermon.sermonDate,
                          ).toLocaleDateString()
                        : "No date"}
                    </td>

                    {/* Video */}

                    <td className="px-6 py-4">
                      {sermon.videoUrl ? (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          Direct
                        </span>
                      ) : sermon.youtubeUrl ? (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                          YouTube
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                          None
                        </span>
                      )}
                    </td>

                    {/* Actions */}

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(sermon)}
                          className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(sermon._id)}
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
        </>
      )}

      {/* =========================
          MODAL
      ========================= */}

      <AddSermonModal
        open={open}
        mode={mode}
        sermon={selectedSermon}
        onClose={() => {
          setOpen(false);
          setSelectedSermon(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
};

export default Sermons;