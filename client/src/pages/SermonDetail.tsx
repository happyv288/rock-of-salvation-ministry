import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, User, PlayCircle } from "lucide-react";

import api from "../api/axois";

type Sermon = {
  _id: string;
  title: string;
  speaker: string;
  description: string;
  scripture: string;
  category: string;
  sermonDate: string;

  youtubeUrl?: string;
  videoUrl?: string;

  image?: string;
  thumbnail?: string;

  featured: boolean;
};

const SermonDetails = () => {
  const { id } = useParams<{ id: string }>();

  const [sermon, setSermon] = useState<Sermon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSermon = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        console.log("Fetching sermon:", id);

        const response = await api.get(`/sermons/${id}`);

        console.log("SERMON RESPONSE:", response.data);
        console.log("VIDEO URL:", response.data?.videoUrl);

        setSermon(response.data);
      } catch (error) {
        console.error("Failed to fetch sermon:", error);
        setSermon(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSermon();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-700" />

          <h2 className="mt-4 text-xl font-semibold">
            Loading sermon...
          </h2>
        </div>
      </div>
    );
  }

  if (!sermon) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h1 className="text-4xl font-bold text-slate-900">
          Sermon Not Found
        </h1>

        <p className="mt-4 text-slate-600">
          The sermon you are looking for could not be found.
        </p>

        <Link
          to="/sermons"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Sermons
        </Link>
      </div>
    );
  }

  const sermonImage =
    sermon.image ||
    sermon.thumbnail ||
    "https://placehold.co/1200x600?text=Sermon";

  return (
    <main className="bg-white">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative h-[420px] overflow-hidden sm:h-[500px]">
        <img
          src={sermonImage}
          alt={sermon.title}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-6">
            <Link
              to="/sermons"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-blue-300"
            >
              <ArrowLeft size={18} />
              Back to Sermons
            </Link>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              {sermon.category}
            </p>

            <h1 className="max-w-4xl text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              {sermon.title}
            </h1>

            <div className="mt-8 flex flex-wrap gap-6 text-white">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{sermon.speaker}</span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar size={18} />

                <span>
                  {new Date(
                    sermon.sermonDate,
                  ).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        {/* Scripture */}

        {sermon.scripture && (
          <div className="mb-8 rounded-xl bg-blue-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Scripture
            </p>

            <p className="mt-2 text-lg font-semibold text-slate-900">
              {sermon.scripture}
            </p>
          </div>
        )}

        {/* =====================================================
            DIRECT CLOUDINARY VIDEO
        ===================================================== */}

        {sermon.videoUrl && (
          <div className="mb-12">
            <div className="mb-4 flex items-center gap-2">
              <PlayCircle className="text-blue-700" size={24} />

              <h2 className="text-2xl font-bold text-slate-900">
                Watch Sermon
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl bg-black shadow-xl">
              <video
                key={sermon.videoUrl}
                src={sermon.videoUrl}
                controls
                playsInline
                preload="metadata"
                className="max-h-[650px] w-full"
              >
                Your browser does not support video playback.
              </video>
            </div>
          </div>
        )}

        {/* =====================================================
            YOUTUBE VIDEO
        ===================================================== */}

        {sermon.youtubeUrl && (
          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">
              Watch on YouTube
            </h2>

            <a
              href={sermon.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Watch on YouTube
            </a>
          </div>
        )}

        {/* =====================================================
            DESCRIPTION
        ===================================================== */}

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            About This Sermon
          </h2>

          <p className="mt-6 whitespace-pre-line text-lg leading-9 text-slate-700">
            {sermon.description}
          </p>
        </div>

        {/* =====================================================
            BACK BUTTON
        ===================================================== */}

        <div className="mt-12 border-t pt-8">
          <Link
            to="/sermons"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            <ArrowLeft size={18} />
            Back to Sermons
          </Link>
        </div>
      </section>
    </main>
  );
};

export default SermonDetails;