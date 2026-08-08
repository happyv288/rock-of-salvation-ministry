import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import AddMinistryModal from "../components/AddMinistryModal";

import {
  getMinistries,
  createMinistry,
  updateMinistry,
  deleteMinistry,
  type Ministry,
} from "../../services/ministry.service";

const Ministries = () => {
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [selectedMinistry, setSelectedMinistry] = useState<Ministry | null>(
    null,
  );

  const loadMinistries = async () => {
    try {
      const data = await getMinistries();
      setMinistries(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load ministries.");
    }
  };

  useEffect(() => {
    loadMinistries();
  }, []);

  const handleSave = async (ministry: Ministry) => {
    try {
      if (mode === "add") {
        await createMinistry(ministry);
        toast.success("Ministry created successfully!");
      } else if (selectedMinistry?._id) {
        await updateMinistry(selectedMinistry._id, ministry);
        toast.success("Ministry updated successfully!");
      }

      await loadMinistries();

      setOpen(false);
      setSelectedMinistry(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to save ministry.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this ministry?")) return;

    try {
      await deleteMinistry(id);

      await loadMinistries();

      toast.success("Ministry deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete ministry.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Ministries</h1>
          <p className="text-slate-500">Manage church ministries.</p>
        </div>

        <button
          onClick={() => {
            setMode("add");
            setSelectedMinistry(null);
            setOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-white"
        >
          <Plus size={20} />
          Add Ministry
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {ministries.map((ministry) => (
          <div
            key={ministry._id}
            className="overflow-hidden rounded-2xl bg-white shadow-lg"
          >
            <img
              src={ministry.image}
              alt={ministry.name}
              className="h-56 w-full object-cover"
            />

            <div className="space-y-3 p-5">
              <h3 className="text-xl font-bold">{ministry.name}</h3>

              <p className="text-sm text-slate-600">
                {ministry.shortDescription}
              </p>

              <p>
                <strong>Leader:</strong> {ministry.leader}
              </p>

              <p>
                <strong>Meeting:</strong> {ministry.meetingDay} •{" "}
                {ministry.meetingTime}
              </p>

              <p>
                <strong>Location:</strong> {ministry.location}
              </p>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    setMode("edit");
                    setSelectedMinistry(ministry);
                    setOpen(true);
                  }}
                  className="flex-1 rounded-lg bg-green-600 py-2 text-white"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(ministry._id!)}
                  className="flex-1 rounded-lg bg-red-600 py-2 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AddMinistryModal
        open={open}
        mode={mode}
        ministry={selectedMinistry}
        onClose={() => {
          setOpen(false);
          setSelectedMinistry(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
};

export default Ministries;
