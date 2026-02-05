import { useEffect, useState } from "react";
import axios from "axios";

export default function CollegeManagement() {
  const [colleges, setColleges] = useState([]);
  const [form, setForm] = useState({
    name: "",
    city: "",
    state: "",
    pincode: "",
    coursesOffered: [],
    facilities: { hostel: false, library: false, lab: false, internet: false },
    scholarships: [],
  });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // Fetch colleges
  const fetchColleges = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/colleges");
      setColleges(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Toggle facility
  const toggleFacility = (facility) => {
    setForm({
      ...form,
      facilities: { ...form.facilities, [facility]: !form.facilities[facility] },
    });
  };

  // Add course
  const addCourse = () => {
    setForm({
      ...form,
      coursesOffered: [
        ...form.coursesOffered,
        { courseName: "", eligibility: "", medium: "", cutOff: "" },
      ],
    });
  };

  // Update course
  const handleCourseChange = (i, field, value) => {
    const updated = [...form.coursesOffered];
    updated[i][field] = value;
    setForm({ ...form, coursesOffered: updated });
  };

  // Remove course
  const removeCourse = (i) => {
    const updated = form.coursesOffered.filter((_, idx) => idx !== i);
    setForm({ ...form, coursesOffered: updated });
  };

  // Add scholarship
  const addScholarship = () => {
    setForm({
      ...form,
      scholarships: [
        ...form.scholarships,
        { title: "", description: "", deadline: "" },
      ],
    });
  };

  // Update scholarship
  const handleScholarshipChange = (i, field, value) => {
    const updated = [...form.scholarships];
    updated[i][field] = value;
    setForm({ ...form, scholarships: updated });
  };

  // Remove scholarship
  const removeScholarship = (i) => {
    const updated = form.scholarships.filter((_, idx) => idx !== i);
    setForm({ ...form, scholarships: updated });
  };

  // Add or update college
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/colleges/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post("http://localhost:5000/api/colleges", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setForm({
        name: "",
        city: "",
        state: "",
        pincode: "",
        coursesOffered: [],
        facilities: { hostel: false, library: false, lab: false, internet: false },
        scholarships: [],
      });
      setEditingId(null);
      fetchColleges();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit college
  const handleEdit = (college) => {
    setForm(college);
    setEditingId(college._id);
  };

  // Delete college
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/colleges/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchColleges();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">College Management</h2>

      {/* College Form */}
      <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded mb-6">
        <h3 className="text-lg font-semibold mb-4">
          {editingId ? "Edit College" : "Add College"}
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="College Name"
            value={form.name}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
            onChange={handleChange}
            className="p-2 border rounded"
          />
        </div>

        {/* Facilities */}
        <div className="mt-4">
          <h4 className="font-semibold">Facilities</h4>
          {["hostel", "library", "lab", "internet"].map((f) => (
            <label key={f} className="mr-4">
              <input
                type="checkbox"
                checked={form.facilities[f]}
                onChange={() => toggleFacility(f)}
              />{" "}
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </label>
          ))}
        </div>

        {/* Courses Offered */}
        <div className="mt-4">
          <h4 className="font-semibold">Courses Offered</h4>
          {form.coursesOffered.map((c, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Course Name"
                value={c.courseName}
                onChange={(e) => handleCourseChange(i, "courseName", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <input
                type="text"
                placeholder="Eligibility"
                value={c.eligibility}
                onChange={(e) => handleCourseChange(i, "eligibility", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <input
                type="text"
                placeholder="Medium"
                value={c.medium}
                onChange={(e) => handleCourseChange(i, "medium", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <input
                type="number"
                placeholder="Cutoff %"
                value={c.cutOff}
                onChange={(e) => handleCourseChange(i, "cutOff", e.target.value)}
                className="p-2 border rounded w-24"
              />
              <button
                type="button"
                onClick={() => removeCourse(i)}
                className="bg-red-500 text-white px-2 rounded"
              >
                X
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addCourse}
            className="px-3 py-1 bg-blue-500 text-white rounded mt-2"
          >
            + Add Course
          </button>
        </div>

        {/* Scholarships */}
        <div className="mt-4">
          <h4 className="font-semibold">Scholarships</h4>
          {form.scholarships.map((s, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Title"
                value={s.title}
                onChange={(e) => handleScholarshipChange(i, "title", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <input
                type="text"
                placeholder="Description"
                value={s.description}
                onChange={(e) => handleScholarshipChange(i, "description", e.target.value)}
                className="p-2 border rounded flex-1"
              />
              <input
                type="date"
                placeholder="Deadline"
                value={s.deadline ? s.deadline.substring(0, 10) : ""}
                onChange={(e) => handleScholarshipChange(i, "deadline", e.target.value)}
                className="p-2 border rounded"
              />
              <button
                type="button"
                onClick={() => removeScholarship(i)}
                className="bg-red-500 text-white px-2 rounded"
              >
                X
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addScholarship}
            className="px-3 py-1 bg-blue-500 text-white rounded mt-2"
          >
            + Add Scholarship
          </button>
        </div>

        <button
          type="submit"
          className="mt-6 px-4 py-2 bg-primary text-white rounded"
        >
          {editingId ? "Update College" : "Add College"}
        </button>
      </form>

      {/* Colleges List */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left text-black">Name</th>
            <th className="border p-2 text-left text-black">Location</th>
            <th className="border p-2 text-left text-black">Courses</th>
            <th className="border p-2 text-left text-black">Scholarships</th>
            <th className="border p-2 text-black">Actions</th>
          </tr>
        </thead>
        <tbody>
          {colleges.map((college) => (
            <tr key={college._id}>
              <td className="border p-2 text-black">{college.name}</td>
              <td className="border p-2 text-black">
                {college.city}, {college.state} ({college.pincode})
              </td>
              <td className="border p-2 text-sm text-black">
                {college.coursesOffered.map((c) => c.courseName).join(", ")}
              </td>
              <td className="border p-2 text-sm text-black">
                {college.scholarships.map((s) => s.title).join(", ")}
              </td>
              <td className="border p-2 text-center text-black">
                <button
                  onClick={() => handleEdit(college)}
                  className="px-3 py-1 bg-blue-500 text-black rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(college._id)}
                  className="px-3 py-1 bg-red-500 text-black rounded text-black"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {colleges.length === 0 && (
        <p className="text-gray-500 mt-4 text-black">No colleges found.</p>
      )}
    </div>
  );
}
