import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlayCircle, Video } from "lucide-react";
import { motion } from "framer-motion";
import { FaYoutube } from "react-icons/fa6";

import { getSermons, type Sermon } from "../services/sermon.service";

/* =========================================================
   CREATE CLOUDINARY VIDEO THUMBNAIL
========================================================= */

const getVideoThumbnail = (videoUrl?: string) => {
  if (!videoUrl) return "";

  try {
    /*
     * Cloudinary video URL:
     *
     * https://res.cloudinary.com/cloud/video/upload/...
     *
     * We change:
     *
     * /video/upload/
     *
     * to:
     *
     * /video/upload/so_2/
     *
     * and change:
     *
     * .mp4
     *
     * to:
     *
     * .jpg
     *
     * so Cloudinary returns a frame from the video.
     */

    if (videoUrl.includes("/video/upload/")) {
      return videoUrl
        .replace("/video/upload/", "/video/upload/so_2/")
        .replace(/\.(mp4|mov|webm|m4v)$/i, ".jpg");
    }

    return "";
  } catch (error) {
    console.error("Failed to create video thumbnail:", error);
    return "";
  }
};

const Sermons = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);

  /* =========================================================
     FETCH SERMONS
  ========================================================= */

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const data = await getSermons();

        // Keep only featured sermons
        const featured = data.filter((sermon) => sermon.featured);

        setSermons(featured);
      } catch (error) {
        console.error("Failed to fetch sermons:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSermons();
  }, []);

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return (
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">Latest Sermons</h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================
     PAGE
  ========================================================= */

  return (
    <section className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">
            Latest Sermons
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Be Encouraged by God's Word
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-600">
            Watch recent messages, grow in faith, and stay connected wherever
            you are.
          </p>
        </div>

        {/* =====================================================
            NO SERMONS
        ===================================================== */}

        {sermons.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <p className="text-slate-500">
              No featured sermons available at the moment.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {sermons.map((sermon, index) => {
              /*
               * Generate thumbnail from Cloudinary video
               */
              const videoThumbnail = getVideoThumbnail(sermon.videoUrl);

              /*
               * Priority:
               *
               * 1. Manually uploaded sermon image
               * 2. Cloudinary video thumbnail
               * 3. YouTube fallback
               * 4. Default sermon placeholder
               */

              const thumbnail = sermon.image || videoThumbnail || "";

              return (
                <motion.div
                  key={sermon._id || sermon.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={`/sermons/${sermon._id}`}
                    className="group block overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
                  >
                    {/* =================================================
                        VIDEO / IMAGE PREVIEW
                    ================================================= */}

                    <div className="relative h-60 overflow-hidden bg-slate-800">
                      {/* =================================================
                          IMAGE / VIDEO THUMBNAIL
                      ================================================= */}

                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={sermon.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                          loading="lazy"
                          onError={(event) => {
                            /*
                             * If Cloudinary thumbnail fails,
                             * hide the broken image.
                             */
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : sermon.youtubeUrl ? (
                        /* ===============================================
                           YOUTUBE FALLBACK
                        =============================================== */

                        <div className="flex h-full w-full items-center justify-center bg-slate-900">
                          <FaYoutube size={80} className="text-red-600" />
                        </div>
                      ) : (
                        /* ===============================================
                           DEFAULT FALLBACK
                        =============================================== */

                        <div className="flex h-full w-full items-center justify-center bg-slate-400">
                          <span className="text-6xl font-bold text-slate-600">
                            Sermon
                          </span>
                        </div>
                      )}

                      {/* =================================================
                          DARK OVERLAY
                      ================================================= */}

                      <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition duration-300 group-hover:bg-black/45">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition duration-300 group-hover:scale-110">
                          <PlayCircle className="h-14 w-14 text-white" />
                        </div>
                      </div>

                      {/* =================================================
                          DIRECT VIDEO BADGE
                      ================================================= */}

                      {sermon.videoUrl && (
                        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                          <Video size={14} />
                          Watch Video
                        </div>
                      )}

                      {/* =================================================
                          YOUTUBE BADGE
                      ================================================= */}

                      {!sermon.videoUrl && sermon.youtubeUrl && (
                        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                          <FaYoutube size={14} />
                          YouTube
                        </div>
                      )}
                    </div>

                    {/* =================================================
                        SERMON INFORMATION
                    ================================================= */}

                    <div className="p-6">
                      {/* Scripture */}

                      <p className="text-sm font-semibold text-blue-700">
                        {sermon.scripture}
                      </p>

                      {/* Title */}

                      <h3 className="mt-2 text-2xl font-bold text-slate-900">
                        {sermon.title}
                      </h3>

                      {/* Speaker */}

                      <p className="mt-3 text-slate-600">{sermon.speaker}</p>

                      {/* Date */}

                      <p className="mt-2 text-sm text-slate-500">
                        {sermon.sermonDate
                          ? new Date(sermon.sermonDate).toLocaleDateString()
                          : ""}
                      </p>

                      {/* =================================================
                          WATCH LINK
                      ================================================= */}

                      <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-700">
                        <PlayCircle size={18} />

                        {sermon.videoUrl
                          ? "Watch Sermon Video"
                          : sermon.youtubeUrl
                            ? "Watch on YouTube"
                            : "View Sermon"}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Sermons;
