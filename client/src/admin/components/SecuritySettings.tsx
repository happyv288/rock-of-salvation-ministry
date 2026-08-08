import { useNavigate } from "react-router-dom";

const SecuritySettings = () => {
  const navigate = useNavigate();

  return (
    <section className="rounded-2xl bg-white p-6 shadow">
      <h2 className="mb-3 text-2xl font-bold">Security</h2>

      <p className="mb-8 text-slate-600">
        Manage your administrator account security.
      </p>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => navigate("/admin/change-password")}
          className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Change Password
        </button>
      </div>
    </section>
  );
};

export default SecuritySettings;