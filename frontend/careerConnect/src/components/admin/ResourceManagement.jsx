import { useEffect, useState } from "react";
import axios from "axios";
import { Download } from "lucide-react";

export default function ResourceManagement() {
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "General",
  });
  const [file, setFile] = useState(null);
  const token = localStorage.getItem("token");

  // Fetch resources
  const fetchResources = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/resources");
      setResources(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Upload resource
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("category", form.category);
      if (file) formData.append("file", file);

      await axios.post("http://localhost:5000/api/resources", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setForm({ title: "", description: "", category: "General" });
      setFile(null);
      fetchResources();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete resource
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/resources/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchResources();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-black">Resource Management</h2>

      {/* Upload Form */}
      <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded mb-6 text-black">
        <h3 className="text-lg font-semibold mb-4 text-black">Upload Resource</h3>
        <div className="grid md:grid-cols-2 gap-4 text-black">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="p-2 border rounded"
          >
            <option value="Science">Science</option>
            <option value="Commerce">Commerce</option>
            <option value="Arts">Arts</option>
            <option value="Vocational">Vocational</option>
            <option value="General">General</option>
          </select>
        </div>
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 border rounded mt-2 w-full"
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="mt-2"
        />
        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-primary text-white rounded"
        >
          Upload
        </button>
      </form>

      {/* Resources List */}
      <h3 className="text-lg font-semibold mb-2">Uploaded Resources</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {resources.map((res) => (
          <div
            key={res._id}
            className="p-4 border rounded shadow hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold">{res.title}</h3>
            <p className="text-gray-600 text-sm">{res.description}</p>
            <p className="text-xs mt-1">
              Category:{" "}
              <span className="font-semibold text-primary">
                {res.category}
              </span>
            </p>
            <div className="mt-3 flex items-center justify-between">
              <a
                href={`http://localhost:5000${res.fileUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 bg-blue-100 text-primary px-3 py-1 rounded hover:bg-blue-200"
              >
                <Download size={16} /> Download
              </a>
              <button
                onClick={() => handleDelete(res._id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {resources.length === 0 && (
        <p className="text-gray-500 mt-4">No resources found.</p>
      )}
    </div>
  );
}
