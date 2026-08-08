import SettingsForm from "../components/SettingsForm";
import SecuritySettings from "../components/SecuritySettings";

const Settings = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
          Website Settings
        </h1>

        <p className="mt-2 text-slate-500">
          Manage church information, social media, livestreams, branding and
          your administrator account.
        </p>
      </div>

      {/* Church Settings */}
      <SettingsForm />

      {/* Password */}
      <SecuritySettings />
    </div>
  );
};

export default Settings;
