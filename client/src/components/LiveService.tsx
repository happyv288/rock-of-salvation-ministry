import { motion } from "framer-motion";
import { FaFacebook, FaTiktok } from "react-icons/fa";
import { Calendar, Clock, Radio } from "lucide-react";
import { Link } from "react-router-dom";

const LiveService = () => {
  return (
    <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-slate-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2  text-sm font-semibold mb-20">
              <Radio size={16} />
              LIVE SERVICES
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              Worship With Us Anywhere
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Join our online services every week and stay connected wherever
              you are in the world.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
            <Link to ="https://web.facebook.com/search/top/?q=rock%20of%20salvation%20worldwide%20ministry"  className="rounded-xl bg-white px-6 py-4 font-semibold text-blue-900 transition hover:scale-105">
                Facebook Live</Link>

             <Link to ="https://www.tiktok.com/@rockofsalvationworldwide/video/7424981889749978373?is_from_webapp=1&sender_device=pc&web_id=7631502084021487126"  className="rounded-xl bg-white px-6 py-4 font-semibold text-blue-900 transition hover:scale-105">
                Tiktok Live</Link>
            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white/10 p-10 backdrop-blur-md"
          >
            <h3 className="mb-8 text-3xl font-bold">Weekly Schedule</h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Calendar />
                <div>
                  <h4 className="font-semibold">Sunday Worship Experience</h4>

                  <p className="text-blue-100">7:00 AM – 11:00 AM</p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaFacebook className="h-6 w-6" />
                <div>
                  <h4 className="font-semibold">Monday Facebook Live</h4>

                  <p className="text-blue-100">7:00 AM</p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaTiktok className="h-6 w-6" />
                <div>
                  <h4 className="font-semibold">Friday TikTok Live</h4>

                  <p className="text-blue-100">8:00 PM</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock />
                <div>
                  <h4 className="font-semibold">Victory Night</h4>

                  <p className="text-blue-100">Last Friday | 11 PM – 5 AM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveService;
