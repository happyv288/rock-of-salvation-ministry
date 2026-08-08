import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import AddGalleryModal from "../components/AddGalleryModal";
import toast from "react-hot-toast";

import {
  getGallery,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
  type GalleryImage,
} from "../../services/gallery.service";

const Gallery = () => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");

  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const data = await getGallery();
      setGallery(data);
    } catch (error) {
      console.error("Failed to load gallery:", error);
    }
  };

  const handleSave = async (image: GalleryImage) => {
    try {
      if (mode === "add") {
        await createGalleryImage({
          title: image.title,
          description: image.description,
          category: image.category,
          image: image.image,
          featured: image.featured,
        });

        toast.success("Gallery image added successfully!");
      } else if (selectedImage?._id) {
        await updateGalleryImage(selectedImage._id, {
          title: image.title,
          description: image.description,
          category: image.category,
          image: image.image,
          featured: image.featured,
        });

        toast.success("Gallery image updated successfully!");
      }

      await loadGallery();
      setOpen(false);
      setSelectedImage(null);
    } catch (error) {
      console.error("Failed to save image:", error);
      toast.error("Failed to save gallery image.");
    }
  };
  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this image?")) return;

    try {
      await deleteGalleryImage(id);

      toast.success("Gallery image deleted successfully!");

      await loadGallery();
    } catch (error) {
      console.error("Failed to delete image:", error);

      toast.error("Failed to delete gallery image.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Gallery
          </h1>

          <p className="mt-2 text-slate-500">Manage church gallery images.</p>
        </div>

        <button
          onClick={() => {
            setMode("add");
            setSelectedImage(null);
            setOpen(true);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 md:w-auto"
        >
          <Plus size={20} />
          Add Image
        </button>
      </div>

      {/* Gallery Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {gallery.map((image) => (
          <div
            key={image._id}
            className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
          >
            <img
              src={image.image || "/placeholder.jpg"}
              alt={image.title}
              className="h-56 w-full object-cover"
            />

            <div className="space-y-4 p-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {image.title}
                </h3>

                <p className="text-sm text-slate-500">{image.category}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setMode("edit");
                    setSelectedImage(image);
                    setOpen(true);
                  }}
                  className="flex-1 rounded-lg bg-green-600 py-2 font-medium text-white transition hover:bg-green-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(image._id!)}
                  className="flex-1 rounded-lg bg-red-600 py-2 font-medium text-white transition hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <AddGalleryModal
        open={open}
        mode={mode}
        image={selectedImage}
        onClose={() => setOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};

export default Gallery;
