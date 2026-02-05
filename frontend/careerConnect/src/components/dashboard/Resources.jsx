import { useEffect, useState } from "react";
import axios from "axios";
import { Download } from "lucide-react";

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/resources", {
          params: filter ? { category: filter } : {},
        });
        setResources(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchResources();
  }, [filter]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-black">Study Resources</h2>

      {/* Filter */}
      <div className="mb-6 flex gap-3 flex-wrap text-black">
        {["", "Science", "Commerce", "Arts", "Vocational", "General"].map(
          (cat) => (
            <button
              key={cat || "all"}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded ${
                filter === cat
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {cat || "All"}
            </button>
          )
        )}
      </div>

      {/* Resources list */}
      <div className="grid md:grid-cols-2 gap-6 text-black">
        {resources.map((res) => (
          <div
            key={res._id}
            className="p-4 border rounded shadow hover:shadow-md transition text-black"
          >
            <h3 className="text-lg font-semibold text-black">{res.title}</h3>
            <p className="text-gray-600 text-sm text-black">{res.description}</p>
            <p className="text-xs mt-1 text-black">
              Category:{" "}
              <span className="font-semibold text-primary text-black">
                {res.category}
              </span>
            </p>
            <div className="mt-3 flex items-center justify-between text-black">
              <p className="text-xs text-gray-500 text-black">
                Uploaded by: {res.uploadedBy?.name || "Admin"}
              </p>
              <a
                href={`http://localhost:5000${res.fileUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 bg-blue-100 text-primary px-3 py-1 rounded hover:bg-blue-200 text-black"
              >
                <Download size={16} /> Download
              </a>
            </div>
          </div>
        ))}
      </div>

      {resources.length === 0 && (
        <p className="text-gray-500 mt-4 text-black">No resources found.</p>
      )}
    </div>
  );
}
