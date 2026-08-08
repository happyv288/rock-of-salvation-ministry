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
    midweekService: "",
    prayerMeeting: "",
    bibleStudy: "",

    // Giving
    givingEmail: "",
    givingPhone: "",

    // Livestream
    livestreamYoutube: "",
    livestreamFacebook: "",
    livestreamZoom: "",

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

const handleLogoUpload = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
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

const handleHeroUpload = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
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
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  setSettings((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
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
        <h2 className="mb-6 text-2xl font-bold">Statistics</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="number"
            name="yearsOfMinistry"
            placeholder="Years of Ministry"
            value={settings.yearsOfMinistry ?? 0}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            type="number"
            name="weeklyServices"
            placeholder="Weekly Services"
            value={settings.weeklyServices ?? 0}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            type="number"
            name="totalMinistries"
            placeholder="Total Ministries"
            value={settings.totalMinistries ?? 0}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            type="number"
            name="livesImpacted"
            placeholder="Lives Impacted"
            value={settings.livesImpacted ?? 0}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />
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
        <h2 className="mb-6 text-2xl font-bold">Service Schedule</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            placeholder="Sunday Service"
            name="sundayService"
            value={settings.sundayService ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Midweek Service"
            name="midweekService"
            value={settings.midweekService ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Prayer Meeting"
            name="prayerMeeting"
            value={settings.prayerMeeting ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Bible Study"
            name="bibleStudy"
            value={settings.bibleStudy ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />
        </div>
      </section>

      {/* Livestream */}
      <section className="rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 text-2xl font-bold">Livestream Links</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            placeholder="YouTube Live"
            name="livestreamYoutube"
            value={settings.livestreamYoutube ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Facebook Live"
            name="livestreamFacebook"
            value={settings.livestreamFacebook ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4"
          />

          <input
            placeholder="Zoom Link"
            name="livestreamZoom"
            value={settings.livestreamZoom ?? ""}
            onChange={handleChange}
            className="rounded-xl border p-4 md:col-span-2"
          />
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
