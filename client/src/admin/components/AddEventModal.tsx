import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axois";
import type { Event } from "../../services/event.service";

type AddEventModalProps = {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  event?: Event | null;
  onSave: (event: Partial<Event>) => void;
};

const emptyForm: Partial<Event> = {
  title: "",
  description: "",
  location: "",
  eventDate: "",
  eventTime: "",
  category: "",
  image: "",
  featured: false,
};

const AddEventModal = ({
  open,
  onClose,
  mode,
  event,
  onSave,
}: AddEventModalProps) => {
  const [formData, setFormData] = useState<Partial<Event>>(emptyForm);

  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  useEffect(() => {
    if (mode === "edit" && event) {
      setFormData({
        ...event,
        eventDate: event.eventDate ? event.eventDate.split("T")[0] : "",
      });
      setPreview(event.image || "");
    } else {
      setFormData(emptyForm);
      setPreview("");
    }
  }, [mode, event, open]);

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Instant preview
    setPreview(URL.createObjectURL(file));

    try {
      setUploading(true);

      const form = new FormData();
      form.append("image", file);

      const { data } = await api.post("/upload", form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Upload Response:", JSON.stringify(data, null, 2));

      const imageUrl = data.imageUrl;

      setFormData((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error(error);

      toast.error("Failed to upload image.");

      setPreview("");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Submitting Event:", formData);

    onSave(formData);

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {mode === "add" ? "Add New Event" : "Edit Event"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-5"
        >
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="mb-2 block font-semibold">Event Title</label>

              <input
                type="text"
                name="title"
                value={formData.title ?? ""}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                required
              />
            </div>

            {/* Date & Time */}
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">Event Date</label>

                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate ?? ""}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Event Time</label>

                <input
                  type="time"
                  name="eventTime"
                  value={formData.eventTime ?? ""}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                  required
                />
              </div>
            </div>

            {/* Category & Venue */}
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">Category</label>

                <input
                  type="text"
                  name="category"
                  value={formData.category ?? ""}
                  onChange={handleChange}
                  placeholder="Conference"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Venue</label>

                <input
                  type="text"
                  name="location"
                  value={formData.location ?? ""}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block font-semibold">Description</label>

              <textarea
                rows={5}
                name="description"
                value={formData.description ?? ""}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                required
              />
            </div>

            {/* Image */}
            <div>
              <label className="mb-2 block font-semibold">Event Image</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploading}
                className="w-full rounded-xl border border-slate-300 p-4"
              />

              {/* Image Preview */}
              {preview && (
                <div className="mt-4 space-y-2">
                  <p className="font-medium text-slate-600">Image Preview</p>

                  <img
                    src={preview}
                    alt="Preview"
                    className="h-64 w-full rounded-xl border object-cover"
                  />
                </div>
              )}
            </div>
            {formData.image && (
              <img
                src={formData.image}
                alt="Preview"
                className="mt-4 h-64 w-full rounded-xl object-cover"
              />
            )}

            {/* Featured */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={formData.featured ?? false}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    featured: e.target.checked,
                  }))
                }
              />

              <label className="font-semibold">Featured Event</label>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              {mode === "add" ? "Save Event" : "Update Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventModal;
