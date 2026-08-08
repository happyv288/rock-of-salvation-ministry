import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import type { Pastor } from "../../services/pastor.service";
import api from "../../api/axois";

type AddPastorModalProps = {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  pastor?: Pastor | null;
  onSave: (pastor: Pastor) => void;
};

const emptyPastor: Pastor = {
  name: "",
  title: "",
  image: "",
  introduction: "",
  biography: "",

  yearsInMinistry: 0,
  churchesPlanted: 0,
  countriesReached: 0,
  booksWritten: 0,

  scripture: "",
  verse: "",
  scriptureMessage: "",

  timeline: [],

  createdAt: "",
  updatedAt: "",
};

const AddPastorModal = ({
  open,
  onClose,
  mode,
  pastor,
  onSave,
}: AddPastorModalProps) => {
  const [formData, setFormData] = useState<Pastor>(emptyPastor);

  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && pastor) {
      setFormData(pastor);
      setPreview(pastor.image || "");
    } else {
      setFormData(emptyPastor);
      setPreview("");
    }
  }, [mode, pastor, open]);

  if (!open) return null;

  // ==============================
  // HANDLE TEXT INPUTS
  // ==============================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "yearsInMinistry" ||
        name === "churchesPlanted" ||
        name === "countriesReached" ||
        name === "booksWritten"
          ? Number(value)
          : value,
    }));
  };

  // ==============================
  // HANDLE IMAGE UPLOAD
  // ==============================

  const handleImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    // 10MB limit
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image must be less than 10MB.");
      e.target.value = "";
      return;
    }

    // Show local preview immediately
    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    try {
      setUploading(true);

      const formDataUpload = new FormData();

      formDataUpload.append("image", file);

      /*
       * IMPORTANT:
       *
       * Your backend route is:
       *
       * POST /api/upload
       *
       * And it returns:
       *
       * {
       *   success: true,
       *   imageUrl: "...",
       *   publicId: "..."
       * }
       */

      const response = await api.post(
        "/upload",
        formDataUpload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      const data = response.data;

      if (!data?.imageUrl) {
        throw new Error("No image URL returned from server.");
      }

      // Save Cloudinary URL
      setFormData((prev) => ({
        ...prev,
        image: data.imageUrl,
      }));

      // Replace local preview with Cloudinary URL
      setPreview(data.imageUrl);

      toast.success("Pastor image uploaded successfully!");
    } catch (error: any) {
      console.error("Image upload failed:", error);

      setPreview(formData.image || "");

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to upload image.",
      );
    } finally {
      setUploading(false);

      e.target.value = "";
    }
  };

  // ==============================
  // SUBMIT
  // ==============================

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (uploading) {
      toast.error("Please wait for the image upload to finish.");
      return;
    }

    if (!formData.image) {
      toast.error("Please upload a pastor image.");
      return;
    }

    onSave(formData);
  };

  // ==============================
  // RENDER
  // ==============================

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* ================= HEADER ================= */}

        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {mode === "edit" ? "Edit Pastor" : "Add Pastor"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={uploading}
            className="rounded-lg p-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={22} />
          </button>
        </div>

        {/* ================= FORM ================= */}

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-6"
        >
          <div className="grid gap-6 md:grid-cols-2">

            {/* Pastor Name */}

            <div>
              <label className="mb-2 block font-semibold">
                Pastor Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700"
                required
              />
            </div>

            {/* Title */}

            <div>
              <label className="mb-2 block font-semibold">
                Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700"
                required
              />
            </div>

            {/* ================= IMAGE ================= */}

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold">
                Pastor Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploading}
                className="w-full cursor-pointer rounded-xl border border-slate-300 p-4 outline-none disabled:cursor-not-allowed disabled:opacity-60"
              />

              <p className="mt-2 text-sm text-slate-500">
                JPG, PNG, WEBP or other image formats. Maximum 10MB.
              </p>
            </div>

            {/* ================= UPLOADING ================= */}

            {uploading && (
              <div className="md:col-span-2">
                <div className="rounded-xl bg-blue-50 p-4 text-sm font-medium text-blue-700">
                  Uploading image to Cloudinary...
                </div>
              </div>
            )}

            {/* ================= IMAGE PREVIEW ================= */}

            {preview && (
              <div className="md:col-span-2">
                <label className="mb-3 block font-semibold">
                  Image Preview
                </label>

                <img
                  src={preview}
                  alt="Pastor preview"
                  className="h-72 w-full rounded-2xl border border-slate-200 object-cover"
                />
              </div>
            )}

            {/* Years */}

            <div>
              <label className="mb-2 block font-semibold">
                Years in Ministry
              </label>

              <input
                type="number"
                name="yearsInMinistry"
                value={formData.yearsInMinistry}
                onChange={handleChange}
                min="0"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />
            </div>

            {/* Churches */}

            <div>
              <label className="mb-2 block font-semibold">
                Churches Planted
              </label>

              <input
                type="number"
                name="churchesPlanted"
                value={formData.churchesPlanted}
                onChange={handleChange}
                min="0"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />
            </div>

            {/* Countries */}

            <div>
              <label className="mb-2 block font-semibold">
                Countries Reached
              </label>

              <input
                type="number"
                name="countriesReached"
                value={formData.countriesReached}
                onChange={handleChange}
                min="0"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />
            </div>

            {/* Books */}

            <div>
              <label className="mb-2 block font-semibold">
                Books Written
              </label>

              <input
                type="number"
                name="booksWritten"
                value={formData.booksWritten}
                onChange={handleChange}
                min="0"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
              />
            </div>

            {/* Introduction */}

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold">
                Introduction
              </label>

              <textarea
                rows={4}
                name="introduction"
                value={formData.introduction}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                required
              />
            </div>

            {/* Biography */}

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold">
                Biography
              </label>

              <textarea
                rows={7}
                name="biography"
                value={formData.biography}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                required
              />
            </div>

            {/* Scripture */}

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold">
                Favorite Scripture
              </label>

              <textarea
                rows={3}
                name="scripture"
                value={formData.scripture}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                required
              />
            </div>

            {/* Verse */}

            <div>
              <label className="mb-2 block font-semibold">
                Verse Reference
              </label>

              <input
                type="text"
                name="verse"
                value={formData.verse}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                required
              />
            </div>

            {/* Scripture Message */}

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold">
                Scripture Message
              </label>

              <textarea
                rows={5}
                name="scriptureMessage"
                value={formData.scriptureMessage}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-700"
                required
              />
            </div>
          </div>

          {/* ================= FOOTER ================= */}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={uploading}
              className="rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={uploading}
              className="rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading
                ? "Uploading Image..."
                : mode === "edit"
                  ? "Update Pastor"
                  : "Save Pastor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPastorModal;