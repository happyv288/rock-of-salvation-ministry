import { motion } from "framer-motion";
import { PlayCircle, Radio, Share2, Users, Clock } from "lucide-react";
import { FaYoutube } from "react-icons/fa6";

const LiveStream = () => {
  const live = true;

  return (
    <section
      id="live-stream"
      className="bg-gradient-to-b from-slate-50 to-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            <Radio size={16} />
            Live Worship Experience
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Join Our Live Broadcast
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Worship with us from anywhere in the world. Experience powerful
            praise, inspiring messages, and heartfelt prayer live.
          </p>
        </motion.div>

        <div className="grid gap-10 xl:grid-cols-[2fr_1fr]">
          {/* Video */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="relative aspect-video w-full">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/YOUR_YOUTUBE_VIDEO_ID"
                title="Live Stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Live Status */}
            <div className="rounded-3xl bg-white p-7 shadow-lg">
              <div className="flex items-center justify-between">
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
                <div className="flex items-center gap-4">
                  <Clock className="text-blue-700" />

                  <div>
                    <p className="font-semibold text-slate-900">Service Time</p>

                    <p className="text-slate-600">Sundays • 9:00 AM</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Users className="text-blue-700" />

                  <div>
                    <p className="font-semibold text-slate-900">
                      Join Our Community
                    </p>

                    <p className="text-slate-600">
                      Worship with believers around the world.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Watch on YouTube */}
            <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-7 text-white shadow-xl">
              <FaYoutube size={34} />

              <h3 className="mt-5 text-2xl font-bold">Watch On YouTube</h3>

              <p className="mt-4 leading-7 text-blue-100">
                If the embedded player doesn't load, you can watch directly on
                our YouTube channel.
              </p>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-blue-700 transition hover:scale-105"
              >
                <PlayCircle size={20} />
                Open YouTube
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

              <button className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-700 py-4 font-semibold text-white transition duration-300 hover:bg-blue-800">
                <Share2 size={20} />
                Share Broadcast
              </button>
            </div>
          </motion.div>
        </div>

        {/* Offline Message */}
        {!live && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto mt-14 max-w-4xl rounded-3xl border border-yellow-200 bg-yellow-50 p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-slate-900">
              We're Currently Offline
            </h3>

            <p className="mt-4 text-lg text-slate-600">
              Our next live service begins every Sunday at 9:00 AM. We look
              forward to worshipping with you.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default LiveStream;
