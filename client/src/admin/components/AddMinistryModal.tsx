import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Ministry } from "../../services/ministry.service";

type AddMinistryModalProps = {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  ministry?: Ministry | null;
  onSave: (ministry: Ministry) => void;
};

const emptyForm: Ministry = {
  name: "",
  description: "",
  fullDescription: "",
  shortDescription: "",
  leader: "",
  meetingDay: "",
  meetingTime: "",
  image: "",
  bibleVerse: "",
  mission: "",
  vision: "",
  location: "",
};

const AddMinistryModal = ({
  open,
  onClose,
  mode,
  ministry,
  onSave,
}: AddMinistryModalProps) => {
  const [formData, setFormData] = useState<Ministry>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImageFile(file);

    setFormData((prev) => ({
      ...prev,
      image: URL.createObjectURL(file),
    }));
  };

  useEffect(() => {
    if (mode === "edit" && ministry) {
      setFormData({
        ...emptyForm,
        ...ministry,
      });
    } else {
      setFormData(emptyForm);
    }
  }, [mode, ministry, open]);

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4">
      <div className="flex h-[90vh] w-full max-w-3xl flex-col rounded-3xl bg-white shadow-2xl">
       
          {/* Header */}
          <div className="flex items-center justify-between border-b px-6 py-5">
            <h2 className="text-2xl font-bold">
              {mode === "add" ? "Add Ministry" : "Edit Ministry"}
            </h2>

            <button
              onClick={onClose}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={22} />
            </button>
          </div>

          {/* Body */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
          >
            {/* Ministry Name */}
            <div>
              <label className="mb-2 block font-semibold">Ministry Name</label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-3"
              />
            </div>

            {/* Short Description */}
            <div>
              <label className="mb-2 block font-semibold">
                Short Description
              </label>

              <textarea
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-3"
              />
            </div>

            {/* Full Description */}
            <div>
              <label className="mb-2 block font-semibold">
                Full Description
              </label>

              <textarea
                rows={6}
                name="fullDescription"
                value={formData.fullDescription}
                onChange={handleChange}
                className="w-full rounded-xl border p-3"
              />
            </div>

            {/* Leader */}
            <div>
              <label className="mb-2 block font-semibold">Leader</label>

              <input
                name="leader"
                value={formData.leader}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-3"
              />
            </div>

            {/* Meeting */}
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">Meeting Day</label>

                <input
                  name="meetingDay"
                  value={formData.meetingDay}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border p-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Meeting Time</label>

                <input
                  name="meetingTime"
                  value={formData.meetingTime}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border p-3"
                />
              </div>
            </div>

            {/* Bible Verse */}
            <div>
              <label className="mb-2 block font-semibold">Bible Verse</label>

              <input
                name="bibleVerse"
                value={formData.bibleVerse}
                onChange={handleChange}
                placeholder="Psalm 133:1"
                className="w-full rounded-xl border p-3"
              />
            </div>

            {/* Mission */}
            <div>
              <label className="mb-2 block font-semibold">Mission</label>

              <textarea
                rows={3}
                name="mission"
                value={formData.mission}
                onChange={handleChange}
                className="w-full rounded-xl border p-3"
              />
            </div>

            {/* Vision */}
            <div>
              <label className="mb-2 block font-semibold">Vision</label>

              <textarea
                rows={3}
                name="vision"
                value={formData.vision}
                onChange={handleChange}
                className="w-full rounded-xl border p-3"
              />
            </div>

            {/* Image */}
            <div>
              <label className="mb-2 block font-semibold">Ministry Image</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full rounded-xl border p-3"
              />
            </div>

            {formData.image && (
              <img
                src={formData.image}
                alt={formData.name}
                className="h-64 w-full rounded-xl object-cover"
              />
            )}

            {/* Footer */}
            <div className="flex justify-end gap-4 border-t pt-6">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border px-6 py-3 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                {mode === "add" ? "Create Ministry" : "Update Ministry"}
              </button>
            </div>
          </form>
        </div>
      </div>
   
  );
};

export default AddMinistryModal;
