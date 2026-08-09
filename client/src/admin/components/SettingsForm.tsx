import React, { useEffect, useState } from "react";
import {
  getSettings,
  updateSettings,
  type Settings,
} from "../../services/settings.service";
import { uploadImage } from "../../services/upload.service";
import toast from "react-hot-toast";

const SettingsForm: React.FC = () => {
  const [settings, setSettings] = useState<Partial<Settings>>({
    // General
    churchName: "",
    shortName: "",
    motto: "",
    about: "",
    logo: "",
    favicon: "",
    heroImage: "",
    welcomeMessage: "",
    vision: "",
    mission: "",

    // Contact
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    mapLink: "",

    // Pastor
    pastorName: "",
    pastorTitle: "",
    pastorBio: "",

    // Statistics
    yearsOfMinistry: 0,
    weeklyServices: 0,
    totalMinistries: 0,
    livesImpacted: 0,

    nextServiceTitle: "",
    nextServiceTheme: "",
    nextServicePreacher: "",
    nextServiceVenue: "",
    nextServiceDate: "",
    nextServiceTime: "",
    nextServiceCountdown: "",

    // Social Media
    facebook: "",
    instagram: "",
    youtube: "",
    tiktok: "",
    twitter: "",

    // Service Schedule
    sundayService: "",
    mondayService: "",
    wednesdayService: "",
    thursdayService: "",
    fridayService: "",
    victoryNight: "",

    midweekService: "",
    prayerMeeting: "",
    bibleStudy: "",

    // Giving
    givingEmail: "",
    givingPhone: "",

    // Livestream
    livestreamLive: false,
    livestreamTitle: "Join Our Live Broadcast",
    livestreamYoutube: "",
    livestreamYoutubeChannel: "",
    livestreamFacebook: "",
    livestreamZoom: "",
    livestreamServiceTime: "Sundays • 8:00 AM",
    livestreamDescription:
      "Worship with us from anywhere in the world. Experience powerful praise, inspiring messages, and heartfelt prayer live.",
    // SEO
    seoTitle: "",
    seoDescription: "",
    seoKeywords: "",

    // Footer
    footerText: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await getSettings();
      setSettings(data);
    } catch (error) {
      console.error("Failed to load settings:", error);
      toast.error("Failed to load settings.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      console.log("Uploading logo...", file);

      const logoUrl = await uploadImage(file);

      console.log("Cloudinary URL:", logoUrl);

      setSettings((prev) => ({
        ...prev,
        logo: logoUrl,
      }));

      toast.success("Logo uploaded. Click 'Save Changes' to publish.");
    } catch (error) {
      console.error("Logo upload failed:", error);

      toast.error("Failed to upload logo.");
    }
  };

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      console.log("Uploading hero...", file);

      const heroUrl = await uploadImage(file);

      console.log("Cloudinary URL:", heroUrl);

      setSettings((prev) => ({
        ...prev,
        heroImage: heroUrl,
      }));

      toast.success("Hero image uploaded. Click 'Save Changes' to publish.");
    } catch (error) {
      console.error("Hero upload failed:", error);

      toast.error("Failed to upload hero image.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setSaving(true);

      await updateSettings(settings);

      toast.success("Settings saved successfully!");
    } catch (error) {
      console.error("Failed to save settings:", error);

      toast.error("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow">
        Loading settings...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Branding */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Branding</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Church Logo */}
          <div>
            <label className="mb-2 block font-medium">Church Logo</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="w-full rounded-xl border p-4"
            />

            {settings.logo && (
              <img
                src={settings.logo}
                alt="Church Logo"
                className="mt-4 h-24 w-24 rounded-xl border object-contain"
              />
            )}
          </div>

          {/* Hero Image */}
          <div>
            <label className="mb-2 block font-medium">Hero Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleHeroUpload}
              className="w-full rounded-xl border p-4"
            />

            {settings.heroImage && (
              <img
                src={settings.heroImage}
                alt="Hero"
                className="mt-4 h-24 w-full rounded-xl border object-cover"
              />
            )}
          </div>
        </div>
      </section>
      {/* Church Information */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Church Information</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-medium">Church Name</label>

            <input
              name="churchName"
              value={settings.churchName ?? ""}
              onChange={handleChange}
              className="w-full rounded-xl border p-4"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Church Motto</label>

            <input
              name="motto"
              value={settings.motto ?? ""}
              onChange={handleChange}
              className="w-full rounded-xl border p-4"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="mb-2 block font-medium">About Church</label>

          <textarea
            rows={5}
            name="about"
            value={settings.about ?? ""}
            onChange={handleChange}
            className="w-full rounded-xl border p-4"
          />
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Next Service</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            name="nextServiceTitle"
            value={settings.nextServiceTitle ?? ""}
            onChange={handleChange}
            placeholder="Next Service Title"
            className="rounded-xl border p-4"
          />

          <input
            name="nextServiceTheme"
            value={settings.nextServiceTheme ?? ""}
            onChange={handleChange}
            placeholder="Theme"
            className="rounded-xl border p-4"
          />

          <input
            name="nextServicePreacher"
            value={settings.nextServicePreacher ?? ""}
            onChange={handleChange}
            placeholder="Preacher"
            className="rounded-xl border p-4"
          />

          <input
            name="nextServiceVenue"
            value={settings.nextServiceVenue ?? ""}
            onChange={handleChange}
            placeholder="Venue"
            className="rounded-xl border p-4"
          />

          <input
            name="nextServiceDate"
            value={settings.nextServiceDate ?? ""}
            onChange={handleChange}
            placeholder="Sunday, July 26, 2026"
            className="rounded-xl border p-4"
          />

          <input
            name="nextServiceTime"
            value={settings.nextServiceTime ?? ""}
            onChange={handleChange}
            placeholder="9:00 AM - 12:00 PM"
            className="rounded-xl border p-4"
          />

          <input
            type="datetime-local"
            name="nextServiceCountdown"
            value={settings.nextServiceCountdown ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4 md:col-span-2"
          />
        </div>
      </section>

      {/* Statistics */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Years of Ministry
            </label>
            <input
              type="number"
              name="yearsOfMinistry"
              value={settings.yearsOfMinistry ?? 0}
              onChange={handleChange}
              className="w-full rounded-xl border p-4"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Weekly Services
            </label>
            <input
              type="number"
              name="weeklyServices"
              value={settings.weeklyServices ?? 0}
              onChange={handleChange}
              className="w-full rounded-xl border p-4"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Total Ministries
            </label>
            <input
              type="number"
              name="totalMinistries"
              value={settings.totalMinistries ?? 0}
              onChange={handleChange}
              className="w-full rounded-xl border p-4"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Lives Impacted
            </label>
            <input
              type="number"
              name="livesImpacted"
              value={settings.livesImpacted ?? 0}
              onChange={handleChange}
              className="w-full rounded-xl border p-4"
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Contact Information</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            placeholder="Church Email"
            name="email"
            value={settings.email ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Phone Number"
            name="phone"
            value={settings.phone ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="WhatsApp"
            name="whatsapp"
            value={settings.whatsapp ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Google Maps Link"
            name="mapLink"
            value={settings.mapLink ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />
        </div>

        <div className="mt-6">
          <textarea
            rows={3}
            placeholder="Church Address"
            name="address"
            value={settings.address ?? ""}
            onChange={handleChange}
            className="w-full rounded-xl border p-4"
          />
        </div>
      </section>

      {/* Pastor */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Pastor Information</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            placeholder="Pastor Name"
            name="pastorName"
            value={settings.pastorName ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Pastor Title"
            name="pastorTitle"
            value={settings.pastorTitle ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />
        </div>

        <div className="mt-6">
          <textarea
            rows={5}
            placeholder="Pastor Biography"
            name="pastorBio"
            value={settings.pastorBio ?? ""}
            onChange={handleChange}
            className="w-full rounded-xl border p-4"
          />
        </div>
      </section>

      {/* Social Media */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Social Media</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            placeholder="Facebook URL"
            name="facebook"
            value={settings.facebook ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Instagram URL"
            name="instagram"
            value={settings.instagram ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="YouTube URL"
            name="youtube"
            value={settings.youtube ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="TikTok URL"
            name="tiktok"
            value={settings.tiktok ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Twitter URL"
            name="twitter"
            value={settings.twitter ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4 md:col-span-2"
          />
        </div>
      </section>
      {/* Service Schedule */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Service Schedule
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage the weekly worship and prayer schedule displayed on the
            website.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Sunday */}
          <div>
            <label className="mb-2 block font-semibold">
              Sunday Worship Service
            </label>

            <input
              name="sundayService"
              value={settings.sundayService ?? ""}
              onChange={handleChange}
              placeholder="7:00 AM - 11:00 AM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          {/* Monday */}
          <div>
            <label className="mb-2 block font-semibold">Monday Service</label>

            <input
              name="mondayService"
              value={settings.mondayService ?? ""}
              onChange={handleChange}
              placeholder="7:00 AM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          {/* Wednesday */}
          <div>
            <label className="mb-2 block font-semibold">
              Wednesday Service
            </label>

            <input
              name="wednesdayService"
              value={settings.wednesdayService ?? ""}
              onChange={handleChange}
              placeholder="8:00 AM - 11:00 AM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          {/* Thursday */}
          <div>
            <label className="mb-2 block font-semibold">
              Thursday Bible Study
            </label>

            <input
              name="thursdayService"
              value={settings.thursdayService ?? ""}
              onChange={handleChange}
              placeholder="6:00 PM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          {/* Friday */}
          <div>
            <label className="mb-2 block font-semibold">
              Friday Prayer Meeting
            </label>

            <input
              name="fridayService"
              value={settings.fridayService ?? ""}
              onChange={handleChange}
              placeholder="8:00 PM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          {/* Victory Night */}
          <div>
            <label className="mb-2 block font-semibold">Victory Night</label>

            <input
              name="victoryNight"
              value={settings.victoryNight ?? ""}
              onChange={handleChange}
              placeholder="11:00 PM - 5:00 AM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          {/* Existing fields */}
          <div>
            <label className="mb-2 block font-semibold">Midweek Service</label>

            <input
              name="midweekService"
              value={settings.midweekService ?? ""}
              onChange={handleChange}
              placeholder="Wednesday • 8:00 AM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Prayer Meeting</label>

            <input
              name="prayerMeeting"
              value={settings.prayerMeeting ?? ""}
              onChange={handleChange}
              placeholder="Friday • 8:00 PM"
              className="w-full rounded-xl border p-4"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Bible Study</label>

            <input
              name="bibleStudy"
              value={settings.bibleStudy ?? ""}
              onChange={handleChange}
              placeholder="Thursday • 6:00 PM"
              className="w-full rounded-xl border p-4"
            />
          </div>
        </div>
      </section>
      {/* Livestream Settings */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Livestream Settings
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Control the live broadcast displayed on the church website.
          </p>
        </div>

        <div className="space-y-6">
          {/* Live Status */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">
                  Broadcast Status
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Turn this on when the church is currently broadcasting.
                </p>
              </div>

              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  name="livestreamLive"
                  checked={Boolean(settings.livestreamLive)}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      livestreamLive: e.target.checked,
                    }))
                  }
                  className="h-5 w-5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />

                <span
                  className={`font-semibold ${
                    settings.livestreamLive ? "text-red-600" : "text-slate-500"
                  }`}
                >
                  {settings.livestreamLive ? "🔴 LIVE" : "OFFLINE"}
                </span>
              </label>
            </div>
          </div>

          {/* Live Title */}
          <div>
            <label
              htmlFor="livestreamTitle"
              className="mb-2 block font-medium text-slate-900"
            >
              Live Broadcast Title
            </label>

            <input
              id="livestreamTitle"
              name="livestreamTitle"
              value={settings.livestreamTitle ?? ""}
              onChange={handleChange}
              placeholder="Join Our Live Broadcast"
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="livestreamDescription"
              className="mb-2 block font-medium text-slate-900"
            >
              Live Broadcast Description
            </label>

            <textarea
              id="livestreamDescription"
              name="livestreamDescription"
              rows={4}
              value={settings.livestreamDescription ?? ""}
              onChange={handleChange}
              placeholder="Worship with us from anywhere in the world..."
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Service Time */}
          <div>
            <label
              htmlFor="livestreamServiceTime"
              className="mb-2 block font-medium text-slate-900"
            >
              Livestream Service Time
            </label>

            <input
              id="livestreamServiceTime"
              name="livestreamServiceTime"
              value={settings.livestreamServiceTime ?? ""}
              onChange={handleChange}
              placeholder="Sundays • 8:00 AM"
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* YouTube Live */}
          <div>
            <label
              htmlFor="livestreamYoutube"
              className="mb-2 block font-medium text-slate-900"
            >
              YouTube Live Video URL
            </label>

            <input
              id="livestreamYoutube"
              name="livestreamYoutube"
              type="url"
              value={settings.livestreamYoutube ?? ""}
              onChange={handleChange}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-2 text-xs text-slate-500">
              Enter the YouTube video/live URL that should appear in the
              embedded player.
            </p>
          </div>

          {/* YouTube Channel */}
          <div>
            <label
              htmlFor="livestreamYoutubeChannel"
              className="mb-2 block font-medium text-slate-900"
            >
              YouTube Channel URL
            </label>

            <input
              id="livestreamYoutubeChannel"
              name="livestreamYoutubeChannel"
              type="url"
              value={settings.livestreamYoutubeChannel ?? ""}
              onChange={handleChange}
              placeholder="https://www.youtube.com/@YourChurch"
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-2 text-xs text-slate-500">
              Used by the "Watch on YouTube" button.
            </p>
          </div>

          {/* Facebook */}
          <div>
            <label
              htmlFor="livestreamFacebook"
              className="mb-2 block font-medium text-slate-900"
            >
              Facebook Page / Live URL
            </label>

            <input
              id="livestreamFacebook"
              name="livestreamFacebook"
              type="url"
              value={settings.livestreamFacebook ?? ""}
              onChange={handleChange}
              placeholder="https://www.facebook.com/YourChurch"
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Zoom */}
          <div>
            <label
              htmlFor="livestreamZoom"
              className="mb-2 block font-medium text-slate-900"
            >
              Zoom Meeting URL
            </label>

            <input
              id="livestreamZoom"
              name="livestreamZoom"
              type="url"
              value={settings.livestreamZoom ?? ""}
              onChange={handleChange}
              placeholder="https://zoom.us/..."
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
      </section>

      {/* Giving */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Giving Contact</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            placeholder="Giving Email"
            name="givingEmail"
            value={settings.givingEmail ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Giving Phone"
            name="givingPhone"
            value={settings.givingPhone ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />
        </div>
      </section>

      {/* SEO */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">SEO Settings</h2>

        <div className="space-y-6">
          <input
            placeholder="SEO Title"
            name="seoTitle"
            value={settings.seoTitle ?? ""}
            onChange={handleChange}
            className="w-full rounded-xl border p-4"
          />

          <textarea
            rows={3}
            placeholder="SEO Description"
            name="seoDescription"
            value={settings.seoDescription ?? ""}
            onChange={handleChange}
            className="w-full rounded-xl border p-4"
          />

          <input
            placeholder="SEO Keywords"
            name="seoKeywords"
            value={settings.seoKeywords ?? ""}
            onChange={handleChange}
            className="w-full rounded-xl border p-4"
          />
        </div>
      </section>

      {/* Footer */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Footer</h2>

        <textarea
          rows={3}
          name="footerText"
          value={settings.footerText ?? ""}
          onChange={handleChange}
          className="w-full rounded-xl border p-4"
        />
      </section>

      {/* Save */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-blue-700 px-10 py-4 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
};

export default SettingsForm;
