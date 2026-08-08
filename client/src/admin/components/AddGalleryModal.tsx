import { useEffect, useState } from "react";
import { X, Upload, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import type { GalleryImage } from "../../services/gallery.service";

type AddGalleryModalProps = {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  image?: GalleryImage | null;
  onSave: (image: GalleryImage) => void;
};

const emptyForm: GalleryImage = {
  title: "",
  description: "",
  category: "",
  image: "",
  featured: false,
};

const AddGalleryModal = ({
  open,
  onClose,
  mode,
  image,
  onSave,
}: AddGalleryModalProps) => {
  const [formData, setFormData] = useState<GalleryImage>(emptyForm);

  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && image) {
      setFormData(image);
      setPreview(image.image || "");
    } else {
      setFormData(emptyForm);
      setPreview("");
    }
  }, [mode, image, open]);

  if (!open) return null;

  // -----------------------------------
  // Handle normal inputs
  // -----------------------------------
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------------
  // Handle image upload
  // -----------------------------------
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    // Maximum 10MB
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image must be less than 10MB.");
      return;
    }

    // -----------------------------------
    // Show local preview immediately
    // -----------------------------------
    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    try {
      setUploading(true);

      const form = new FormData();

      form.append("image", file);

      // Get token
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : undefined,
        body: form,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image upload failed.");
      }

      // -----------------------------------
      // Your backend returns imageUrl
      // -----------------------------------
      const uploadedImageUrl = data.imageUrl;

      if (!uploadedImageUrl) {
        throw new Error("Image uploaded but no image URL was returned.");
      }

      setFormData((prev) => ({
        ...prev,
        image: uploadedImageUrl,
      }));

      // Replace local preview with Cloudinary URL
      setPreview(uploadedImageUrl);

      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error("Image upload error:", error);

      toast.error(
        error instanceof Error ? error.message : "Failed to upload image.",
      );

      // Clear preview if upload failed
      setPreview(formData.image || "");
    } finally {
      setUploading(false);

      // Allow selecting the same file again
      e.target.value = "";
    }
  };

  // -----------------------------------
  // Submit
  // -----------------------------------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (uploading) {
      toast.error("Please wait for the image to finish uploading.");
      return;
    }

    if (!formData.image) {
      toast.error("Please upload a gallery image.");
      return;
    }

    if (!formData.title.trim()) {
      toast.error("Please enter an image title.");
      return;
    }

    if (!formData.category.trim()) {
      toast.error("Please enter a category.");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please enter a description.");
      return;
    }

    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {mode === "add" ? "Add Gallery Image" : "Edit Gallery Image"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Upload and manage church gallery images.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={uploading}
            className="rounded-lg p-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={24} />
          </button>
        </div>

        {/* ================= FORM ================= */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-6"
        >
          <div className="space-y-6">
            {/* ================= TITLE ================= */}
            <div>
              <label className="mb-2 block font-semibold text-slate-800">
                Image Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Victory Night 2026"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* ================= CATEGORY ================= */}
            <div>
              <label className="mb-2 block font-semibold text-slate-800">
                Category
              </label>

              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                placeholder="Victory Night"
                className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* ================= DESCRIPTION ================= */}
            <div>
              <label className="mb-2 block font-semibold text-slate-800">
                Description
              </label>

              <textarea
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Describe this gallery image..."
                className="w-full resize-none rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* ================= IMAGE UPLOAD ================= */}
            <div>
              <label className="mb-2 block font-semibold text-slate-800">
                Gallery Image
              </label>

              <label
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition ${
                  uploading
                    ? "cursor-not-allowed border-slate-200 bg-slate-50"
                    : "border-slate-300 hover:border-blue-600 hover:bg-blue-50"
                }`}
              >
                {uploading ? (
                  <>
                    <Loader2 size={36} className="animate-spin text-blue-700" />

                    <p className="mt-3 font-semibold text-slate-700">
                      Uploading image...
                    </p>

                    <p className="mt-1 text-sm text-slate-500">Please wait</p>
                  </>
                ) : (
                  <>
                    <Upload size={36} className="text-blue-700" />

                    <p className="mt-3 font-semibold text-slate-700">
                      Click to upload an image
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      PNG, JPG, JPEG or WEBP — max 10MB
                    </p>
                  </>
                )}

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  onChange={handleImageChange}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>

            {/* ================= IMAGE PREVIEW ================= */}
            {preview && (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="block font-semibold text-slate-800">
                    Image Preview
                  </label>

                  {uploading && (
                    <span className="text-sm font-medium text-blue-700">
                      Uploading...
                    </span>
                  )}
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  <img
                    src={preview}
                    alt={formData.title || "Gallery preview"}
                    className="h-72 w-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* ================= FEATURED ================= */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
              <input
                id="featured"
                type="checkbox"
                checked={formData.featured}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    featured: e.target.checked,
                  }))
                }
                className="h-5 w-5 rounded border-slate-300 text-blue-700 focus:ring-blue-500"
              />

              <label
                htmlFor="featured"
                className="font-semibold text-slate-800"
              >
                Featured Image
              </label>
            </div>
          </div>

          {/* ================= FOOTER ================= */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={uploading}
              className="w-full rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={uploading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-auto"
            >
              {uploading && <Loader2 size={18} className="animate-spin" />}

              {uploading
                ? "Uploading..."
                : mode === "add"
                  ? "Save Image"
                  : "Update Image"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddGalleryModal;
