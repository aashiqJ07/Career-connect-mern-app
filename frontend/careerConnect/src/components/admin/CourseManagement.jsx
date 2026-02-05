import { useEffect, useState } from "react";
import axios from "axios";

export default function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    stream: "Science",
    careers: [],
  });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // Fetch courses
  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses");
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add career
  const addCareer = () => {
    setForm({
      ...form,
      careers: [...form.careers, { title: "", type: "", details: "" }],
    });
  };

  // Update career
  const handleCareerChange = (i, field, value) => {
    const updated = [...form.careers];
    updated[i][field] = value;
    setForm({ ...form, careers: updated });
  };

  // Remove career
  const removeCareer = (i) => {
    const updated = form.careers.filter((_, idx) => idx !== i);
    setForm({ ...form, careers: updated });
  };

  // Add or update course
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/courses/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post("http://localhost:5000/api/courses", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setForm({ name: "", description: "", stream: "Science", careers: [] });
      setEditingId(null);
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit course
  const handleEdit = (course) => {
    setForm(course);
    setEditingId(course._id);
  };

  // Delete course
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-black">Course Management</h2>

      {/* Course Form */}
      <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded mb-6 text-black">
        <h3 className="text-lg font-semibold mb-4 text-black">
          {editingId ? "Edit Course" : "Add Course"}
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-black">
          <input
            type="text"
            name="name"
            placeholder="Course Name"
            value={form.name}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <select
            name="stream"
            value={form.stream}
            onChange={handleChange}
            className="p-2 border rounded"
          >
            <option value="Science">Science</option>
            <option value="Commerce ">Commerce</option>
            <option value="Arts">Arts</option>
            <option value="Vocational">Vocational</option>
          </select>
        </div>
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 border rounded mt-2 w-full"
        />

        {/* Careers */}
        <div className="mt-4 text-black">
          <h4 className="font-semibold">Career Pathways</h4>
          {form.careers.map((c, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Title"
                value={c.title}
                onChange={(e) => handleCareerChange(i, "title", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <input
                type="text"
                placeholder="Type (Job/Exam/Study)"
                value={c.type}
                onChange={(e) => handleCareerChange(i, "type", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <input
                type="text"
                placeholder="Details"
                value={c.details}
                onChange={(e) => handleCareerChange(i, "details", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <button
                type="button"
                onClick={() => removeCareer(i)}
                className="bg-red-500 text-white px-2 rounded"
              >
                X
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addCareer}
            className="px-3 py-1 bg-blue-500 text-white rounded mt-2"
          >
            + Add Career
          </button>
        </div>

        <button
          type="submit"
          className="mt-6 px-4 py-2 bg-primary text-black rounded"
        >
          {editingId ? "Update Course" : "Add Course"}
        </button>
      </form>

      {/* Courses List */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left text-black">Name</th>
            <th className="border p-2 text-left text-black">Stream</th>
            <th className="border p-2 text-left text-black">Careers</th>
            <th className="border p-2 text-black">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course._id}>
              <td className="border p-2 text-black">{course.name}</td>
              <td className="border p-2 text-black">{course.stream}</td>
              <td className="border p-2 text-sm text-black">
                {course.careers.map((c) => c.title).join(", ")}
              </td>
              <td className="border p-2 text-center text-black">
                <button
                  onClick={() => handleEdit(course)}
                  className="px-3 py-1 bg-blue-500 text-black rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(course._id)}
                  className="px-3 py-1 bg-red-500 text-black rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {courses.length === 0 && (
        <p className="text-gray-500 mt-4 text-black">No courses found.</p>
      )}
    </div>
  );
}
