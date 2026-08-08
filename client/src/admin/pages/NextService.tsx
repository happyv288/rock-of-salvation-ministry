import { useEffect, useState } from "react";
import api from "../../api/axois";

type Service = {
  title: string;
  description: string;
  day: string;
  startTime: string;
  endTime: string;
  location: string;
  address: string;
};

const NextService = () => {
  const [form, setForm] = useState<Service>({
    title: "",
    description: "",
    day: "",
    startTime: "",
    endTime: "",
    location: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchService();
  }, []);

  const fetchService = async () => {
    try {
      const { data } = await api.get("/services");

      if (data.success) {
        setForm(data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const { data } = await api.put("/services", form);

      alert(data.message);

      fetchService();
    } catch (err) {
      console.log(err);
      alert("Failed to update service");
    }

    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="mb-8 text-3xl font-bold">
        Edit Next Service
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div>
          <label className="mb-2 block font-semibold">
            Title
          </label>

          <input
            className="w-full rounded-xl border p-3"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Description
          </label>

          <textarea
            rows={4}
            className="w-full rounded-xl border p-3"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <label className="mb-2 block font-semibold">
              Day
            </label>

            <input
              className="w-full rounded-xl border p-3"
              name="day"
              value={form.day}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Start Time
            </label>

            <input
              className="w-full rounded-xl border p-3"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              End Time
            </label>

            <input
              className="w-full rounded-xl border p-3"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Location
          </label>

          <input
            className="w-full rounded-xl border p-3"
            name="location"
            value={form.location}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Address
          </label>

          <textarea
            rows={3}
            className="w-full rounded-xl border p-3"
            name="address"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <button
          disabled={loading}
          className="rounded-xl bg-blue-700 px-8 py-3 text-white"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default NextService;