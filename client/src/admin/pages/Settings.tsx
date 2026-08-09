import { Settings as SettingsIcon, ShieldCheck } from "lucide-react";

import SettingsForm from "../components/SettingsForm";
import SecuritySettings from "../components/SecuritySettings";

const Settings = () => {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <SettingsIcon size={25} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Website Settings
            </h1>

            <p className="mt-1 text-slate-500">
              Manage your church information, statistics, social media,
              livestream, branding and administrator account.
            </p>
          </div>
        </div>
      </div>

      {/* General Settings */}
      <SettingsForm />

      {/* Security */}
      <div>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">Security</h2>

            <p className="text-sm text-slate-500">
              Manage your administrator account security.
            </p>
          </div>
        </div>

        <SecuritySettings />
      </div>
    </div>
  );
};

export default Settings;
