import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import {
  MapPin,
  Phone,
  Mail,
  Heart,
  ChevronRight,
} from "lucide-react";
import { useSettings } from "../context/SettingsContext";

const Footer = () => {
  const year = new Date().getFullYear();
  const { settings } = useSettings();

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Church */}
          <div>
            <h2 className="text-3xl font-bold text-blue-400">
              {settings?.churchName || "Church Name"}
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              {settings?.about ||
                "Raising lives through the Word of God, prayer, worship and the power of the Holy Spirit."}
            </p>

            <div className="mt-8 rounded-2xl border border-blue-900/40 bg-blue-900/10 p-5">
              <p className="italic text-slate-300">
                "Let everything that has breath praise the Lord."
              </p>

              <p className="mt-3 font-semibold text-blue-300">
                Psalm 150:6
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold">Quick Links</h3>

            <ul className="space-y-4">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Our Pastor", "/pastor"],
                ["Programs", "/programs"],
                ["Ministries", "/ministries"],
                ["Events", "/events"],
                ["Sermons", "/sermons"],
                ["Prayer Request", "/prayer"],
                ["Contact", "/contact"],
                ["Give", "/give"],
              ].map(([label, url]) => (
                <li key={label}>
                  <Link
                    to={url}
                    className="group flex items-center gap-2 text-slate-300 transition hover:text-blue-400"
                  >
                    <ChevronRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold">
              Service Times
            </h3>

            <div className="space-y-5 text-slate-300">
              <div>
                <h4 className="font-semibold text-white">
                  Sunday Worship
                </h4>

                <p className="text-blue-400">
                  7:00 AM – 11:00 AM
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Monday Facebook Live
                </h4>

                <p className="text-blue-400">7:00 AM</p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Friday TikTok Live
                </h4>

                <p className="text-blue-400">8:00 PM</p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Victory Night
                </h4>

                <p className="text-blue-400">
                  Last Friday • 11:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold">
              Contact Us
            </h3>

            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin
                  className="mt-1 text-blue-400"
                  size={18}
                />

                <p className="text-slate-300">
                  {settings?.address}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-blue-400" size={18} />

                <p className="text-slate-300">
                  {settings?.phone}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-blue-400" size={18} />

                <p className="text-slate-300">
                  {settings?.email}
                </p>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-8 flex gap-4">
              <a
                href={settings?.facebook || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-blue-700"
              >
                <FaFacebookF />
              </a>

              <a
                href={settings?.instagram || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-pink-600"
              >
                <FaInstagram />
              </a>

              <a
                href={settings?.tiktok || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-slate-700"
              >
                <FaTiktok />
              </a>

              <a
                href={settings?.youtube || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-red-600"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-20 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center text-sm text-slate-400 md:flex-row">
            <p>
              {settings?.footerText ||
                `© ${year} ${
                  settings?.churchName || "Church"
                }. All Rights Reserved.`}
            </p>

            <p className="flex items-center gap-2">
              Made with
              <Heart
                size={15}
                className="fill-red-500 text-red-500"
              />
              for God's Glory
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;