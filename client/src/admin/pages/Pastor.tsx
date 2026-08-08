import { useEffect, useState } from "react";
import { Edit } from "lucide-react";

import AddPastorModal from "../components/AddPastorModal";
import toast from "react-hot-toast";

import {
  getPastor,
  savePastor,
  type Pastor,
} from "../../services/pastor.service";

const PastorPage = () => {
  const [pastor, setPastor] = useState<Pastor | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadPastor();
  }, []);

  const loadPastor = async () => {
    try {
      const data = await getPastor();
      setPastor(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load pastor information.");
    }
  };

  const handleSave = async (data: Pastor) => {
    try {
      await savePastor(data);

      await loadPastor();

      setOpen(false);

      toast.success(
        pastor
          ? "Pastor information updated successfully!"
          : "Pastor information added successfully!",
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to save pastor information.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pastor</h1>
          <p className="text-slate-500">Manage your pastor information.</p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-white"
        >
          <Edit size={18} />
          {pastor ? "Edit Pastor" : "Add Pastor"}
        </button>
      </div>

      {pastor && (
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
          <img
            src={pastor.image}
            alt={pastor.name}
            className="h-80 w-full object-cover"
          />

          <div className="space-y-4 p-6">
            <h2 className="text-3xl font-bold">{pastor.name}</h2>

            <p className="text-blue-700 font-semibold">{pastor.title}</p>

            <p>{pastor.introduction}</p>

            <hr />

            <p>{pastor.biography}</p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div>
                <strong>Years:</strong> {pastor.yearsInMinistry}
              </div>

              <div>
                <strong>Churches:</strong> {pastor.churchesPlanted}
              </div>

              <div>
                <strong>Countries:</strong> {pastor.countriesReached}
              </div>

              <div>
                <strong>Books:</strong> {pastor.booksWritten}
              </div>
            </div>
          </div>
        </div>
      )}

      <AddPastorModal
        open={open}
        mode={pastor ? "edit" : "add"}
        pastor={pastor}
        onClose={() => setOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};

export default PastorPage;
