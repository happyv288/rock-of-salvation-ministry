import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  MapPin,
  UserRound,
  ArrowLeft,
} from "lucide-react";

import { getMinistryBySlug, type Ministry } from "../services/ministry.service";
import SEO from "../components/SEO";

const MinistryDetails = () => {
  const { slug } = useParams();

  const [ministry, setMinistry] = useState<Ministry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const loadMinistry = async () => {
      try {
        const data = await getMinistryBySlug(slug);
        setMinistry(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadMinistry();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center text-2xl">Loading ministry...</div>
    );
  }

  if (!ministry) {
    return (
      <div className="py-32 text-center text-2xl">Ministry not found.</div>
    );
  }

  return (
    <>
      <>
        <SEO
          title="Ministry Details"
          description="Find out more about our ministries, their mission, vision, and how you can get involved."
          url={`/ministries/${ministry.slug}`}
        />
        {/* Hero */}

        <section className="relative h-[450px]">
          <img
            src={ministry.image}
            alt={ministry.name}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-blue-950/70" />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
            <div>
              <Link
                to="/ministries"
                className="mb-6 inline-flex items-center gap-2 text-white"
              >
                <ArrowLeft size={18} />
                Back to Ministries
              </Link>

              <h1 className="text-5xl font-bold text-white">{ministry.name}</h1>

              <p className="mt-4 max-w-3xl text-xl text-blue-100">
                {ministry.shortDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Content */}

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-16 lg:grid-cols-3">
            {/* Left */}

            <div className="space-y-10 lg:col-span-2">
              <div>
                <h2 className="mb-5 text-3xl font-bold">About this Ministry</h2>

                <p className="leading-8 text-slate-700">
                  {ministry.fullDescription}
                </p>
              </div>

              <div>
                <h2 className="mb-5 text-3xl font-bold">Our Mission</h2>

                <p className="leading-8 text-slate-700">{ministry.mission}</p>
              </div>

              <div>
                <h2 className="mb-5 text-3xl font-bold">Our Vision</h2>

                <p className="leading-8 text-slate-700">{ministry.vision}</p>
              </div>

              <div className="rounded-3xl bg-blue-50 p-8">
                <h2 className="mb-4 text-2xl font-bold">Bible Verse</h2>

                <blockquote className="text-xl italic text-blue-900">
                  "{ministry.bibleVerse}"
                </blockquote>
              </div>
            </div>

            {/* Right */}

            <aside className="space-y-6">
              <div className="rounded-3xl border p-8 shadow-sm">
                <h3 className="mb-6 text-2xl font-bold">Meeting Information</h3>

                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <CalendarDays className="text-blue-700" />
                    {ministry.meetingDay}
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock3 className="text-blue-700" />
                    {ministry.meetingTime}
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="text-blue-700" />
                    {ministry.location}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border p-8 shadow-sm">
                <h3 className="mb-5 text-2xl font-bold">Ministry Leader</h3>

                <div className="flex items-center gap-3">
                  <UserRound
                    className="rounded-full bg-blue-100 p-2 text-blue-700"
                    size={48}
                  />

                  <div>
                    <h4 className="font-bold">{ministry.leader}</h4>

                    <p className="text-slate-500">Ministry Leader</p>
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className="block rounded-2xl bg-blue-700 py-4 text-center font-semibold text-white"
              >
                Join This Ministry
              </Link>
            </aside>
          </div>
        </section>
      </>
    </>
  );
};

export default MinistryDetails;
