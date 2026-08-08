import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axois";

type Sermon = {
  _id?: string;

  title: string;
  speaker: string;
  scripture: string;
  category: string;
  sermonDate: string;

  youtubeUrl?: string;

  // Direct uploaded sermon video
  videoUrl?: string;

  description: string;

  // Sermon thumbnail/image
  image?: string;

  featured: boolean;
};

type AddSermonModalProps = {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  sermon?: Sermon | null;
  onSave: (sermon: Sermon) => void;
};

const emptyForm: Sermon = {
  title: "",
  speaker: "",
  scripture: "",
  category: "",
  sermonDate: "",
  youtubeUrl: "",
  videoUrl: "",
  description: "",
  image: "",
  featured: false,
};

const AddSermonModal = ({
  open,
  onClose,
  mode,
  sermon,
  onSave,
}: AddSermonModalProps) => {
  const [formData, setFormData] = useState<Sermon>(emptyForm);

  const [imagePreview, setImagePreview] = useState("");
  const [videoPreview, setVideoPreview] = useState("");

  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  /*
   * Load existing sermon when editing
   */
  useEffect(() => {
    if (mode === "edit" && sermon) {
      setFormData({
        ...emptyForm,
        ...sermon,
      });

      setImagePreview(sermon.image || "");
      setVideoPreview(sermon.videoUrl || "");
    } else {
      setFormData(emptyForm);
      setImagePreview("");
      setVideoPreview("");
    }
  }, [mode, sermon, open]);

  if (!open) return null;

  /*
   * Handle normal text inputs
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /*
   * Upload sermon image
   */
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    // Maximum 5MB
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB.");
      e.target.value = "";
      return;
    }

    // Show local preview immediately
    const localPreview = URL.createObjectURL(file);
    setImagePreview(localPreview);

    try {
      setUploadingImage(true);

      const form = new FormData();
      form.append("image", file);

      const { data } = await api.post("/upload", form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      /*
       * Your backend returns:
       *
       * {
       *   success: true,
       *   imageUrl: "...",
       *   publicId: "..."
       * }
       */

      if (!data?.imageUrl) {
        throw new Error("Image URL was not returned by the server.");
      }

      setFormData((prev) => ({
        ...prev,
        image: data.imageUrl,
      }));

      setImagePreview(data.imageUrl);

      toast.success("Sermon image uploaded successfully.");
    } catch (error) {
      console.error("Image upload error:", error);

      toast.error("Failed to upload sermon image.");

      // Restore previous image if upload fails
      setImagePreview(formData.image || "");
    } finally {
      setUploadingImage(false);

      e.target.value = "";
    }
  };

  /*
   * Upload direct sermon video
   */
  const handleVideoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    console.log("VIDEO SELECTED:", file.name);
    console.log("VIDEO TYPE:", file.type);
    console.log("VIDEO SIZE:", file.size);

    if (!file.type.startsWith("video/")) {
      toast.error("Please select a video file.");
      return;
    }

    // 200MB
    if (file.size > 200 * 1024 * 1024) {
      toast.error("Video must be less than 200MB.");
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setVideoPreview(localPreview);

    try {
      setUploadingVideo(true);

      const form = new FormData();

      form.append("video", file);

      console.log("Uploading video...");

      const response = await api.post("/upload/video", form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("UPLOAD RESPONSE:", response.data);

      if (!response.data?.videoUrl) {
        throw new Error("Server did not return a video URL.");
      }

      setFormData((prev) => ({
        ...prev,
        videoUrl: response.data.videoUrl,
      }));

      setVideoPreview(response.data.videoUrl);

      toast.success("Sermon video uploaded successfully!");
    } catch (error: any) {
      console.error("VIDEO UPLOAD ERROR:", error);

      console.error("STATUS:", error?.response?.status);
      console.error("DATA:", error?.response?.data);
      console.error("MESSAGE:", error?.message);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to upload sermon video.",
      );
    } finally {
      setUploadingVideo(false);
    }
  };

  /*
   * Submit sermon
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (uploadingImage || uploadingVideo) {
      toast.error("Please wait for the upload to finish.");
      return;
    }

    if (!formData.title.trim()) {
      toast.error("Please enter the sermon title.");
      return;
    }

    if (!formData.speaker.trim()) {
      toast.error("Please enter the speaker.");
      return;
    }

    if (!formData.scripture.trim()) {
      toast.error("Please enter the scripture.");
      return;
    }

    if (!formData.category.trim()) {
      toast.error("Please enter the sermon category.");
      return;
    }

    if (!formData.sermonDate) {
      toast.error("Please select the sermon date.");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please enter a sermon description.");
      return;
    }

    /*
     * You can have either:
     *
     * YouTube video
     * OR
     * Direct uploaded video
     *
     * Both can also exist if you want.
     */

    onSave(formData);

    toast.success(
      mode === "add"
        ? "Sermon saved successfully!"
        : "Sermon updated successfully!",
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:max-w-2xl lg:max-w-4xl">
        {/* ====================================================== */}
        {/* HEADER */}
        {/* ====================================================== */}

        <div className="flex items-center justify-between border-b px-5 py-4 sm:px-6 sm:py-5">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {mode === "add" ? "Add New Sermon" : "Edit Sermon"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={uploadingImage || uploadingVideo}
            className="rounded-lg p-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={24} />
          </button>
        </div>

        {/* ====================================================== */}
        {/* FORM */}
        {/* ====================================================== */}

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-5 py-5 sm:px-6"
        >
          <div className="space-y-5">
            {/* Title */}
            <div>
              <label className="mb-2 block font-semibold">Sermon Title</label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-700"
                required
              />
            </div>

            {/* Speaker & Category */}
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">Speaker</label>

                <input
                  type="text"
                  name="speaker"
                  value={formData.speaker}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-700"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Category</label>

                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Faith"
                  className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-700"
                  required
                />
              </div>
            </div>

            {/* Scripture */}
            <div>
              <label className="mb-2 block font-semibold">Scripture</label>

              <input
                type="text"
                name="scripture"
                value={formData.scripture}
                onChange={handleChange}
                placeholder="John 3:16"
                className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-700"
                required
              />
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block font-semibold">Sermon Date</label>

              <input
                type="date"
                name="sermonDate"
                value={formData.sermonDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-700"
                required
              />
            </div>

            {/* ====================================================== */}
            {/* YOUTUBE */}
            {/* ====================================================== */}

            <div>
              <label className="mb-2 block font-semibold">YouTube Link</label>

              <input
                type="url"
                name="youtubeUrl"
                value={formData.youtubeUrl || ""}
                onChange={handleChange}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-700"
              />

              <p className="mt-1 text-sm text-slate-500">
                Optional. Visitors can watch the sermon on YouTube.
              </p>
            </div>

            {/* ====================================================== */}
            {/* DIRECT VIDEO UPLOAD */}
            {/* ====================================================== */}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <label className="mb-2 block font-semibold text-slate-900">
                Upload Sermon Video
              </label>

              <input
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                disabled={uploadingVideo}
                className="w-full rounded-xl border border-slate-300 bg-white p-3 outline-none"
              />

              <p className="mt-2 text-sm text-slate-500">
                Upload an MP4 or other supported video. Maximum size: 200MB.
              </p>

              {uploadingVideo && (
                <div className="mt-3 rounded-xl bg-blue-50 p-3">
                  <p className="text-sm font-medium text-blue-700">
                    Uploading sermon video...
                  </p>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-blue-100">
                    <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-700" />
                  </div>
                </div>
              )}

              {/* Video Preview */}
              {videoPreview && (
                <div className="mt-5 space-y-2">
                  <p className="font-medium text-slate-600">Video Preview</p>

                  <video
                    src={videoPreview}
                    controls
                    className="max-h-80 w-full rounded-xl border bg-black"
                  >
                    Your browser does not support video playback.
                  </video>
                </div>
              )}
            </div>

            {/* ====================================================== */}
            {/* DESCRIPTION */}
            {/* ====================================================== */}

            <div>
              <label className="mb-2 block font-semibold">Description</label>

              <textarea
                rows={5}
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-700"
                required
              />
            </div>

            {/* ====================================================== */}
            {/* IMAGE */}
            {/* ====================================================== */}

            <div>
              <label className="mb-2 block font-semibold">
                Sermon Image / Thumbnail
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploadingImage}
                className="w-full rounded-xl border border-slate-300 p-3 outline-none"
              />

              <p className="mt-2 text-sm text-slate-500">
                Maximum image size: 5MB.
              </p>

              {uploadingImage && (
                <p className="mt-2 text-sm font-medium text-blue-700">
                  Uploading image...
                </p>
              )}

              {/* Image Preview */}
              {imagePreview && (
                <div className="mt-4 space-y-2">
                  <p className="font-medium text-slate-600">Image Preview</p>

                  <img
                    src={imagePreview}
                    alt="Sermon preview"
                    className="h-64 w-full rounded-xl border object-cover"
                  />
                </div>
              )}
            </div>

            {/* ====================================================== */}
            {/* FEATURED */}
            {/* ====================================================== */}

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    featured: e.target.checked,
                  }))
                }
                className="h-4 w-4"
              />

              <label className="font-semibold">Featured Sermon</label>
            </div>
          </div>

          {/* ====================================================== */}
          {/* FOOTER */}
          {/* ====================================================== */}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={uploadingImage || uploadingVideo}
              className="w-full rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={uploadingImage || uploadingVideo}
              className="w-full rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {uploadingImage || uploadingVideo
                ? "Uploading..."
                : mode === "add"
                  ? "Save Sermon"
                  : "Update Sermon"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSermonModal;
