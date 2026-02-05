import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar as BigCalendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import "react-big-calendar/lib/css/react-big-calendar.css";
import enUS from "date-fns/locale/en-US";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

export default function TimelineManagement() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "Admission",
    startDate: "",
    endDate: "",
  });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // Fetch events
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/timeline");
      setEvents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or update event
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/timeline/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post("http://localhost:5000/api/timeline", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setForm({
        title: "",
        description: "",
        type: "Admission",
        startDate: "",
        endDate: "",
      });
      setEditingId(null);
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit event
  const handleEdit = (event) => {
    setForm({
      title: event.title,
      description: event.description,
      type: event.type,
      startDate: event.startDate.substring(0, 10),
      endDate: event.endDate.substring(0, 10),
    });
    setEditingId(event._id);
  };

  // Delete event
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/timeline/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  // Prepare events for calendar
  const calendarEvents = events.map((e) => ({
    id: e._id,
    title: `${e.title} (${e.type})`,
    start: new Date(e.startDate),
    end: new Date(e.endDate),
  }));

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-black">Timeline Management</h2>

      {/* Event Form */}
      <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded mb-6 text-black">
        <h3 className="text-lg font-semibold mb-4 text-black">
          {editingId ? "Edit Event" : "Add Event"}
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-black">
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={form.title}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="p-2 border rounded"
          >
            <option value="Admission">Admission</option>
            <option value="Scholarship">Scholarship</option>
            <option value="Exam">Exam</option>
            <option value="Counseling">Counseling</option>
          </select>
        </div>
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 border rounded mt-2 w-full"
        />
        <div className="grid md:grid-cols-2 gap-4 mt-2 text-black">
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className="p-2 border rounded"
          />
        </div>

        <button
          type="submit"
          className="mt-6 px-4 py-2 bg-primary text-black rounded"
        >
          {editingId ? "Update Event" : "Add Event"}
        </button>
      </form>

      {/* Calendar View */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 text-black">Calendar View</h3>
        <div className="h-[500px] bg-white rounded shadow p-2 text-black">
          <BigCalendar
            localizer={localizer}
            events={calendarEvents}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 450 }}
          />
        </div>
      </div>

      {/* Events Table */}
      <h3 className="text-lg font-semibold mb-2 text-black">Events List</h3>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left text-black">Title</th>
            <th className="border p-2 text-left text-black">Type</th>
            <th className="border p-2 text-left text-black">Start</th>
            <th className="border p-2 text-left text-black">End</th>
            <th className="border p-2 text-black">Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event._id}>
              <td className="border p-2">{event.title}</td>
              <td className="border p-2">{event.type}</td>
              <td className="border p-2">
                {new Date(event.startDate).toLocaleDateString()}
              </td>
              <td className="border p-2">
                {new Date(event.endDate).toLocaleDateString()}
              </td>
              <td className="border p-2 text-center">
                <button
                  onClick={() => handleEdit(event)}
                  className="px-3 py-1 bg-blue-500 rounded mr-2 text-black"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(event._id)}
                  className="px-3 py-1 bg-red-500 text-black rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {events.length === 0 && (
        <p className="text-gray-500 mt-4 text-black">No events found.</p>
      )}
    </div>
  );
}
