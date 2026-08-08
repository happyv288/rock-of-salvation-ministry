import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import AddEventModal from "../components/AddEventModal";
import toast from "react-hot-toast";

import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  type Event,
} from "../../services/event.service";

const Events = () => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");

  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await getEvents();

      console.log("Events:", data);
      console.log("Is Array:", Array.isArray(data));

      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async (event: Partial<Event>) => {
    try {
      if (mode === "add") {
        await createEvent(event);
        toast.success("Event created successfully!");
      } else if (selectedEvent?._id) {
        await updateEvent(selectedEvent._id, event);
        toast.success("Event updated successfully!");
      }

      await loadEvents();
      setOpen(false);
      setSelectedEvent(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to save event.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this event?")) return;

    try {
      await deleteEvent(id);

      toast.success("Event deleted successfully!");

      await loadEvents();
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete event.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Events</h1>

          <p className="mt-2 text-slate-500">Manage church events.</p>
        </div>

        <button
          onClick={() => {
            setMode("add");
            setSelectedEvent(null);
            setOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={20} />
          Add Event
        </button>
      </div>

      {/* Desktop */}
      <div className="hidden overflow-x-auto rounded-2xl bg-white shadow-lg md:block">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-6 py-4 text-left">Image</th>
              <th className="px-6 py-4 text-left">Title</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-left">Location</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr key={event._id} className="border-t hover:bg-slate-50">
                <td className="px-6 py-4">
                  <img
                    src={event.image || "/placeholder.jpg"}
                    alt={event.title}
                    className="h-16 w-24 rounded-lg object-cover"
                  />
                </td>

                <td className="px-6 py-4 font-medium">{event.title}</td>

                <td className="px-6 py-4">
                  {new Date(event.eventDate).toLocaleDateString()}
                </td>

                <td className="px-6 py-4">{event.location}</td>

                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => {
                        setMode("edit");
                        setSelectedEvent(event);
                        setOpen(true);
                      }}
                      className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => event._id && handleDelete(event._id)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {events.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-500">
                  No events found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="grid gap-5 md:hidden">
        {events.map((event) => (
          <div key={event._id} className="rounded-2xl bg-white p-5 shadow-lg">
 <div>
  <p className="text-xs text-red-600 break-all">
    {event.image}
  </p>

  <img
    src={event.image || "/placeholder.jpg"}
    alt={event.title}
    className="h-16 w-24 rounded-lg object-cover border"
  />
</div>

            <h3 className="text-xl font-bold">{event.title}</h3>

            <p className="mt-2 text-slate-600">
              📅 {new Date(event.eventDate).toLocaleDateString()}
            </p>

            <p className="mt-1 text-slate-600">📍 {event.location}</p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => {
                  setMode("edit");
                  setSelectedEvent(event);
                  setOpen(true);
                }}
                className="flex-1 rounded-lg bg-green-600 py-3 text-white"
              >
                Edit
              </button>

              <button
                onClick={() => event._id && handleDelete(event._id)}
                className="flex-1 rounded-lg bg-red-600 py-3 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <AddEventModal
        open={open}
        mode={mode}
        event={selectedEvent}
        onClose={() => {
          setOpen(false);
          setSelectedEvent(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
};

export default Events;
