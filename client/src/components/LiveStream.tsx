import { motion } from "framer-motion";
import { PlayCircle, Radio, Share2, Users, Clock } from "lucide-react";
import { FaYoutube } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import toast from "react-hot-toast";

const LIVE_CONFIG = {
  // Change this to true only when you want to display the LIVE state.
  live: true,

  // Your YouTube live video ID.
  // Example: https://www.youtube.com/watch?v=ABC123
  // The ID is: ABC123
  youtubeVideoId: "",

  // Your church YouTube channel
  youtubeChannelUrl: "https://www.youtube.com/",

  // Your church Facebook page
  facebookUrl: "https://www.facebook.com/",

  serviceTime: "Sundays • 8:00 AM",

  title: "Join Our Live Broadcast",

  description:
    "Worship with us from anywhere in the world. Experience powerful praise, inspiring messages, and heartfelt prayer live.",
};

const LiveStream = () => {
  const {
    live,
    youtubeVideoId,
    youtubeChannelUrl,
    facebookUrl,
    serviceTime,
    title,
    description,
  } = LIVE_CONFIG;

  const handleShare = async () => {
    const shareUrl = window.location.href;

    const shareData = {
      title: "Rock of Salvation Worldwide Ministry",
      text: "Join us for our live worship service at Rock of Salvation Worldwide Ministry.",
      url: shareUrl,
    };

    try {
      // Phones/tablets and supported browsers
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      // Desktop fallback: copy the link
      await navigator.clipboard.writeText(shareUrl);

      toast.success("Broadcast link copied! You can now share it.");
    } catch (error) {
      // User closing/cancelling the native share menu isn't an error
      if ((error as DOMException)?.name === "AbortError") {
        return;
      }

      console.error("Share failed:", error);

      // Final fallback
      try {
        await navigator.clipboard.writeText(shareUrl);
        toast.success("Broadcast link copied!");
      } catch {
        toast.error("Unable to share the broadcast.");
      }
    }
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-5 py-2 text-sm font-semibold text-red-600">
            <Radio size={17} />
            Live Worship Experience
          </div>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            {title}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
        </motion.div>

        <div className="grid gap-10 xl:grid-cols-[2fr_1fr]">
          {/* Video */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-3xl bg-black shadow-2xl"
          >
            <div className="relative aspect-video w-full">
              {youtubeVideoId ? (
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  title="Rock of Salvation Live Stream"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-slate-900 px-6 text-center text-white">
                  <Radio
                    size={55}
                    className={`mb-5 ${
                      live ? "animate-pulse text-red-500" : "text-slate-400"
                    }`}
                  />

                  {live ? (
                    <>
                      <h3 className="text-2xl font-bold">We Are Live!</h3>

                      <p className="mt-3 max-w-md text-slate-300">
                        Our live broadcast is currently available on our YouTube
                        and Facebook pages.
                      </p>

                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <a
                          href={youtubeChannelUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:bg-red-700"
                        >
                          <FaYoutube size={20} />
                          Watch on YouTube
                        </a>

                        <a
                          href={facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:bg-blue-700"
                        >
                          <FaFacebook size={20} />
                          Watch on Facebook
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="text-2xl font-bold">
                        We're Currently Offline
                      </h3>

                      <p className="mt-3 max-w-md text-slate-300">
                        Our next live service will be available on our social
                        media platforms.
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Live Status */}
            <div className="rounded-3xl bg-white p-7 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-bold text-slate-900">
                  Broadcast Status
                </h3>

                {live ? (
                  <span className="flex items-center gap-2 rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
                    <span className="h-3 w-3 animate-pulse rounded-full bg-red-600" />
                    LIVE
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500">
                    Offline
                  </span>
                )}
              </div>

              <div className="mt-8 space-y-5">
                {/* Service Time */}
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-blue-50 p-3">
                    <Clock className="text-blue-700" size={22} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">Service Time</p>

                    <p className="mt-1 text-slate-600">{serviceTime}</p>
                  </div>
                </div>

                {/* Community */}
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-blue-50 p-3">
                    <Users className="text-blue-700" size={22} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Join Our Community
                    </p>

                    <p className="mt-1 text-slate-600">
                      Worship with believers around the world.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* YouTube */}
            <div className="rounded-3xl bg-gradient-to-r from-red-600 to-red-700 p-7 text-white shadow-xl">
              <FaYoutube size={38} />

              <h3 className="mt-5 text-2xl font-bold">Watch On YouTube</h3>

              <p className="mt-4 leading-7 text-red-100">
                Follow our YouTube channel for live services, sermons, worship
                and other church broadcasts.
              </p>

              <a
                href={youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-red-600 transition hover:scale-105"
              >
                <PlayCircle size={20} />
                Open YouTube
              </a>
            </div>

            {/* Facebook */}
            <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-7 text-white shadow-xl">
              <FaFacebook size={38} />

              <h3 className="mt-5 text-2xl font-bold">Follow Us On Facebook</h3>

              <p className="mt-4 leading-7 text-blue-100">
                Join us on Facebook for live broadcasts, announcements, church
                programs and updates.
              </p>

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-blue-700 transition hover:scale-105"
              >
                <FaFacebook size={20} />
                Open Facebook
              </a>
            </div>

            {/* Share */}
            <div className="rounded-3xl bg-white p-7 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900">
                Invite Someone
              </h3>

              <p className="mt-3 text-slate-600">
                Share today's live service with your family and friends.
              </p>
              <button
                type="button"
                onClick={handleShare}
                className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-700 py-4 font-semibold text-white transition duration-300 hover:bg-blue-800"
              >
                <Share2 size={20} />
                Share Broadcast
              </button>
            </div>
          </motion.div>
        </div>

        {/* Offline Message */}
        {!live && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-14 max-w-4xl rounded-3xl border border-yellow-200 bg-yellow-50 p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-slate-900">
              We're Currently Offline
            </h3>

            <p className="mt-4 text-lg text-slate-600">
              Our next live service is available every Sunday. We look forward
              to worshipping with you.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
              >
                <FaYoutube />
                YouTube
              </a>

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                <FaFacebook size={18} />
                Facebook
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default LiveStream;
