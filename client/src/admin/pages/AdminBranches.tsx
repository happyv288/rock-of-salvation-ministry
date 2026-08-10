import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Building2,
  Edit,
  ImagePlus,
  MapPin,
  Phone,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import {
  createBranch,
  deleteBranch,
  getBranches,
  updateBranch,
  type Branch,
  type BranchPayload,
} from "../../services/branch.service";

const emptyBranch: BranchPayload = {
  name: "",
  address: "",
  serviceTime: "",
  pastorName: "",
  phone: "",
  whatsapp: "",
  email: "",
  mapLink: "",
  image: "",
  description: "",
  isMainBranch: false,
  isActive: true,
};

const AdminBranches = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<BranchPayload>(emptyBranch);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  // =========================================================
  // LOAD BRANCHES
  // =========================================================

  const loadBranches = async () => {
    try {
      setLoading(true);

      const data = await getBranches();

      setBranches(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load branches:", error);
      toast.error("Failed to load branches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBranches();
  }, []);

  // =========================================================
  // HANDLE INPUT
  // =========================================================

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // HANDLE CHECKBOX
  // =========================================================

  const handleCheckbox = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  // =========================================================
  // HANDLE IMAGE
  // =========================================================

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    // Limit to 5MB
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setImageFile(file);

    // Create preview
    const previewUrl = URL.createObjectURL(file);

    setImagePreview(previewUrl);
  };

  // =========================================================
  // REMOVE SELECTED IMAGE
  // =========================================================

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");

    setFormData((prev) => ({
      ...prev,
      image: "",
    }));
  };

  // =========================================================
  // OPEN CREATE FORM
  // =========================================================

  const handleAdd = () => {
    setEditingId(null);
    setFormData({ ...emptyBranch });

    setImageFile(null);
    setImagePreview("");

    setShowForm(true);
  };

  // =========================================================
  // OPEN EDIT FORM
  // =========================================================

  const handleEdit = (branch: Branch) => {
    if (!branch._id) return;

    setEditingId(branch._id);

    setImageFile(null);

    setImagePreview(branch.image ?? "");

    setFormData({
      name: branch.name,
      address: branch.address,
      serviceTime: branch.serviceTime,
      pastorName: branch.pastorName ?? "",
      phone: branch.phone ?? "",
      whatsapp: branch.whatsapp ?? "",
      email: branch.email ?? "",
      mapLink: branch.mapLink ?? "",
      image: branch.image ?? "",
      description: branch.description ?? "",
      isMainBranch: branch.isMainBranch,
      isActive: branch.isActive,
    });

    setShowForm(true);
  };

  // =========================================================
  // UPLOAD IMAGE TO CLOUDINARY
  // =========================================================

  const uploadImageToCloudinary = async (file: File): Promise<string> => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error(
        "Cloudinary configuration is missing. Check your client/.env file.",
      );
    }

    const cloudinaryFormData = new FormData();

    cloudinaryFormData.append("file", file);
    cloudinaryFormData.append("upload_preset", uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: cloudinaryFormData,
      },
    );

    if (!response.ok) {
      throw new Error("Cloudinary image upload failed");
    }

    const data = await response.json();

    if (!data.secure_url) {
      throw new Error("Cloudinary did not return an image URL");
    }

    return data.secure_url;
  };

  // =========================================================
  // SAVE BRANCH
  // =========================================================

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Branch name is required");
      return;
    }

    if (!formData.address.trim()) {
      toast.error("Branch address is required");
      return;
    }

    if (!formData.serviceTime.trim()) {
      toast.error("Service time is required");
      return;
    }

    try {
      setSaving(true);

      let imageUrl = formData.image;

      // Upload new image if selected
      if (imageFile) {
        const uploadToast = toast.loading("Uploading branch image...");

        try {
          imageUrl = await uploadImageToCloudinary(imageFile);

          toast.success("Image uploaded successfully", {
            id: uploadToast,
          });
        } catch (error) {
          toast.error("Failed to upload image", {
            id: uploadToast,
          });

          throw error;
        }
      }

      const branchData: BranchPayload = {
        ...formData,
        image: imageUrl,
      };

      if (editingId) {
        await updateBranch(editingId, branchData);

        toast.success("Branch updated successfully");
      } else {
        await createBranch(branchData);

        toast.success("Branch added successfully");
      }

      // Reset form
      setShowForm(false);
      setEditingId(null);
      setFormData({ ...emptyBranch });
      setImageFile(null);
      setImagePreview("");

      await loadBranches();
    } catch (error) {
      console.error("Failed to save branch:", error);

      toast.error(
        editingId ? "Failed to update branch" : "Failed to add branch",
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // DELETE BRANCH
  // =========================================================

  const handleDelete = async (id?: string) => {
    if (!id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this branch?",
    );

    if (!confirmed) return;

    try {
      await deleteBranch(id);

      toast.success("Branch deleted successfully");

      await loadBranches();
    } catch (error) {
      console.error("Failed to delete branch:", error);

      toast.error("Failed to delete branch");
    }
  };

  // =========================================================
  // CLOSE FORM
  // =========================================================

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ ...emptyBranch });
    setImageFile(null);
    setImagePreview("");
  };

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-10">
      <div className="mx-auto max-w-7xl">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-bold text-slate-900">
              <Building2 className="text-blue-700" />
              Church Branches
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your church branches and locations.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            <Plus size={20} />
            Add Branch
          </button>
        </div>

        {/* =====================================================
            FORM
        ===================================================== */}

        {showForm && (
          <div className="mb-8 rounded-2xl bg-white p-6 shadow-lg">
            {/* FORM HEADER */}

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {editingId ? "Edit Branch" : "Add Branch"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Add the branch information below.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X />
              </button>
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
              {/* NAME */}

              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-slate-700">
                  Branch Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Rock of Salvation Ministry (Ejigbo Branch)"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* ADDRESS */}

              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-slate-700">
                  Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  placeholder="10, Alh Kamoru St, Ejigbo, Lagos 102214, Lagos, Nigeria"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* SERVICE TIME */}

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Service Time
                </label>

                <input
                  name="serviceTime"
                  value={formData.serviceTime}
                  onChange={handleChange}
                  placeholder="8:00 AM - 11:00 AM"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* PASTOR */}

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Pastor / Branch Leader
                </label>

                <input
                  name="pastorName"
                  value={formData.pastorName}
                  onChange={handleChange}
                  placeholder="Pastor Evans"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* PHONE */}

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Phone
                </label>

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="08080030065"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* WHATSAPP */}

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  WhatsApp
                </label>

                <input
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="08080030065"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* EMAIL */}

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Email
                </label>

                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="branch@email.com"
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* MAP */}

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Google Maps Link
                </label>

                <input
                  name="mapLink"
                  value={formData.mapLink}
                  onChange={handleChange}
                  placeholder="https://maps.google.com/..."
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* =================================================
                  IMAGE
              ================================================= */}

              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-slate-700">
                  Branch Image
                </label>

                <div className="rounded-xl border-2 border-dashed border-slate-300 p-5 transition hover:border-blue-400">
                  <div className="flex flex-col items-center justify-center">
                    <ImagePlus size={36} className="mb-3 text-blue-600" />

                    <p className="mb-1 font-semibold text-slate-700">
                      Upload branch image
                    </p>

                    <p className="mb-4 text-sm text-slate-500">
                      PNG, JPG or WEBP — maximum 5MB
                    </p>

                    <label className="cursor-pointer rounded-lg bg-blue-50 px-5 py-2.5 font-semibold text-blue-700 transition hover:bg-blue-100">
                      Choose Image
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* IMAGE PREVIEW */}

                  {imagePreview && (
                    <div className="relative mt-5 overflow-hidden rounded-xl">
                      <img
                        src={imagePreview}
                        alt="Branch preview"
                        className="h-64 w-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute right-3 top-3 rounded-full bg-black/70 p-2 text-white transition hover:bg-red-600"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* DESCRIPTION */}

              <div className="md:col-span-2">
                <label className="mb-2 block font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell visitors about this branch..."
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* CHECKBOXES */}

              <div className="flex flex-wrap gap-6 md:col-span-2">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    name="isMainBranch"
                    checked={formData.isMainBranch}
                    onChange={handleCheckbox}
                    className="h-5 w-5 rounded border-slate-300"
                  />

                  <span className="font-medium text-slate-700">
                    Main Branch
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleCheckbox}
                    className="h-5 w-5 rounded border-slate-300"
                  />

                  <span className="font-medium text-slate-700">
                    Active Branch
                  </span>
                </label>
              </div>

              {/* BUTTONS */}

              <div className="flex flex-wrap gap-3 md:col-span-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Branch"
                      : "Add Branch"}
                </button>

                <button
                  type="button"
                  onClick={handleCloseForm}
                  disabled={saving}
                  className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* =====================================================
            BRANCH LIST
        ===================================================== */}

        {loading ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <p className="text-slate-500">Loading branches...</p>
          </div>
        ) : branches.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <Building2 size={48} className="mx-auto text-slate-300" />

            <p className="mt-4 text-slate-500">
              No branches have been added yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {branches.map((branch) => (
              <div
                key={branch._id}
                className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:shadow-xl"
              >
                {/* IMAGE */}

                {branch.image && (
                  <img
                    src={branch.image}
                    alt={branch.name}
                    className="h-56 w-full object-cover"
                  />
                )}

                <div className="p-6">
                  {/* TITLE */}

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {branch.name}
                      </h3>

                      {branch.isMainBranch && (
                        <span className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                          Main Branch
                        </span>
                      )}
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        branch.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {branch.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  {/* DETAILS */}

                  <div className="mt-5 space-y-3 text-slate-600">
                    <div className="flex gap-3">
                      <MapPin
                        className="mt-0.5 shrink-0 text-blue-700"
                        size={19}
                      />

                      <span>{branch.address}</span>
                    </div>

                    <div className="flex gap-3">
                      <Phone
                        className="mt-0.5 shrink-0 text-blue-700"
                        size={19}
                      />

                      <span>{branch.phone || "No phone added"}</span>
                    </div>
                  </div>

                  {/* SERVICE */}

                  <p className="mt-4 font-semibold text-blue-700">
                    Sunday: {branch.serviceTime}
                  </p>

                  {/* PASTOR */}

                  {branch.pastorName && (
                    <p className="mt-2 text-slate-600">
                      Pastor: {branch.pastorName}
                    </p>
                  )}

                  {/* DESCRIPTION */}

                  {branch.description && (
                    <p className="mt-3 line-clamp-3 text-sm text-slate-500">
                      {branch.description}
                    </p>
                  )}

                  {/* ACTIONS */}

                  <div className="mt-6 flex gap-3 border-t pt-5">
                    <button
                      type="button"
                      onClick={() => handleEdit(branch)}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                      <Edit size={17} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(branch._id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      <Trash2 size={17} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBranches;
