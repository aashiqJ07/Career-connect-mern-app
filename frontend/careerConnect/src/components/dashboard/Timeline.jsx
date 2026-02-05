import { useEffect, useState } from "react";
import axios from "axios";

export default function Timeline() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/timeline", {
          params: filter ? { type: filter } : {},
        });
        setEvents(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvents();
  }, [filter]);

  const eventColors = {
    Admission: "bg-green-500",
    Scholarship: "bg-blue-500",
    Exam: "bg-red-500",
    Counseling: "bg-yellow-500",
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-black">Timeline Tracker</h2>

      {/* Filter */}
      <div className="mb-6 flex gap-3 text-black">
        {["", "Admission", "Scholarship", "Exam", "Counseling"].map((type) => (
          <button
            key={type || "all"}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded ${
              filter === type
                ? "bg-primary text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {type || "All"}
          </button>
        ))}
      </div>

      {/* Timeline events */}
      <div className="relative border-l border-gray-300 pl-6 text-black">
        {events.map((event) => (
          <div key={event._id} className="mb-8 ml-2 text-black">
            <span
              className={`absolute -left-3 w-6 h-6 text-black rounded-full border-2 border-white ${
                eventColors[event.type] || "bg-gray-400"
              }`}
            ></span>
            <div className="bg-white p-4 rounded shadow text-black">
              <h3 className="text-lg font-semibold text-black">{event.title}</h3>
              <p className="text-gray-600 text-sm mb-2 text-black">{event.description}</p>
              <p className="text-sm">
                <span className="font-semibold text-black">Type:</span> {event.type}
              </p>
              <p className="text-sm">
                <span className="font-semibold text-black">Start:</span>{" "}
                {new Date(event.startDate).toLocaleDateString()}
              </p>
              <p className="text-sm text-black">
                <span className="font-semibold text-black">End:</span>{" "}
                {new Date(event.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {events.length === 0 && (
        <p className="text-gray-500 mt-4 text-black">No events found.</p>
      )}
    </div>
  );
}
