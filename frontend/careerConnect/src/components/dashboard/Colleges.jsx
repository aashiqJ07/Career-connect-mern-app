import { useEffect, useState } from "react";
import axios from "axios";

export default function Colleges() {
  const [colleges, setColleges] = useState([]);
  const [filters, setFilters] = useState({ city: "", state: "", pincode: "" });

  const fetchColleges = async () => {
    try {
      const params = {};
      if (filters.city) params.city = filters.city;
      if (filters.state) params.state = filters.state;
      if (filters.pincode) params.pincode = filters.pincode;

      const res = await axios.get("http://localhost:5000/api/colleges", {
        params,
      });
      setColleges(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []); // load all initially

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleSearch = (e) => {
    e.preventDefault();
    fetchColleges();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-black">Nearby Government Colleges</h2>

      {/* Search filters */}
      <form
        onSubmit={handleSearch}
        className="flex flex-wrap gap-4 mb-6 bg-gray-100 p-4 rounded text-black"
      >
        <input
          type="text"
          name="city"
          placeholder="City"
          value={filters.city}
          onChange={handleChange}
          className="p-2 border rounded flex-1"
        />
        <input
          type="text"
          name="state"
          placeholder="State"
          value={filters.state}
          onChange={handleChange}
          className="p-2 border rounded flex-1"
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={filters.pincode}
          onChange={handleChange}
          className="p-2 border rounded flex-1"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded text-black"
        >
          Search
        </button>
      </form>

      {/* Colleges list */}
      <div className="grid md:grid-cols-2 gap-6">
        {colleges.map((college) => (
          <div
            key={college._id}
            className="p-4 border rounded shadow hover:shadow-md transition text-black"
          >
            <h3 className="text-xl font-semibold text-black">{college.name}</h3>
            <p className="text-gray-600 text-sm text-black">
              {college.city}, {college.state} – {college.pincode}
            </p>

            {/* Courses */}
            <div className="mt-3">
              <h4 className="font-semibold text-black">Courses Offered:</h4>
              <ul className="list-disc ml-6 text-sm text-black">
                {college.coursesOffered.map((c, i) => (
                  <li key={i}>
                    {c.courseName} – Cutoff: {c.cutOff}% | Medium: {c.medium}
                  </li>
                ))}
              </ul>
            </div>

            {/* Facilities */}
            <div className="mt-3 text-black">
              <h4 className="font-semibold">Facilities:</h4>
              <p className="text-sm">
                {college.facilities.hostel && "🏠 Hostel, "}
                {college.facilities.library && "📚 Library, "}
                {college.facilities.lab && "🔬 Labs, "}
                {college.facilities.internet && "🌐 Internet"}
              </p>
            </div>

            {/* Scholarships */}
            {college.scholarships.length > 0 && (
              <div className="mt-3 text-black">
                <h4 className="font-semibold text-black">Scholarships:</h4>
                <ul className="list-disc ml-6 text-sm text-black">
                  {college.scholarships.map((s, i) => (
                    <li key={i}>
                      {s.title} (Deadline:{" "}
                      {new Date(s.deadline).toLocaleDateString()})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {colleges.length === 0 && (
        <p className="text-gray-500 mt-4 text-black">No colleges found for your filters.</p>
      )}
    </div>
  );
}
