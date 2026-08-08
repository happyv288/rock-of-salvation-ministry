import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { useEffect, useState } from "react"
import api from "../api/axois";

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
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchService();
  }, []);

  const fetchService = async () => {
    try {
      const { data } = await api.get("/services");

      if (data.success) {
        setService(data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="-mt-16 relative z-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-white p-8 shadow-2xl">
          Loading next service...
        </div>
      </section>
    );
  }

  if (!service) {
    return null;
  }

  return (
    <section className="-mt-16 relative z-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 rounded-3xl bg-white p-8 shadow-2xl lg:grid-cols-3">
          {/* Service */}
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-blue-100 p-4">
              <CalendarDays className="h-7 w-7 text-blue-700" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-blue-700">
                Next Service
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {service.title}
              </h3>

              <p className="mt-2 text-slate-600">
                {service.description}
              </p>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-blue-100 p-4">
              <Clock3 className="h-7 w-7 text-blue-700" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-blue-700">
                Time
              </p>

              <h3 className="mt-2 text-xl font-bold text-slate-900">
                {service.day}
              </h3>

              <p className="mt-2 text-slate-600">
                {service.startTime} - {service.endTime}
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-blue-100 p-4">
              <MapPin className="h-7 w-7 text-blue-700" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-blue-700">
                Location
              </p>

              <h3 className="mt-2 text-xl font-bold text-slate-900">
                {service.location}
              </h3>

              <p className="mt-2 text-slate-600">
                {service.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NextService;