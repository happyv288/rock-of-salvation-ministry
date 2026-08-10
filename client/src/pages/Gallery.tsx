import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import PageTransition from "../components/PageTransition";

import { getGallery, type GalleryImage } from "../services/gallery.service";


const Gallery = () => {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const data = await getGallery();
      setGallery(data);
    } catch (error) {
      console.error("Failed to load gallery", error);
    }
  };

  return (
    <>
    
      <PageTransition>
        <main className="bg-slate-50 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
                Gallery
              </span>

              <h1 className="mt-4 text-5xl font-bold text-slate-900">
                Moments of Worship & Fellowship
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
                Every picture tells a story of God's goodness, worship,
                fellowship and transformed lives.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((photo, index) => (
                <motion.div
                  key={photo._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group overflow-hidden rounded-3xl shadow-lg"
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="bg-white p-5">
                    <h3 className="font-semibold text-slate-900">
                      {photo.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {photo.category}
                    </p>

                    <p className="mt-2 text-sm text-slate-600">
                      {photo.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </PageTransition>
    </>
  );
};

export default Gallery;
