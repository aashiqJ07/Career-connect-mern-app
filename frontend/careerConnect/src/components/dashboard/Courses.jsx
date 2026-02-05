import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCourses();
  }, []);

  const handleSelect = (course) => {
    setSelected(course);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-black">Courses & Career Mapping</h2>

      {/* List of courses */}
      <div className="grid md:grid-cols-2 gap-4 text-black">
        {courses.map((c) => (
          <div
            key={c._id}
            className={`p-4 border text-black rounded shadow cursor-pointer hover:shadow-md ${
              selected?._id === c._id ? "border-primary" : ""
            }`}
            onClick={() => handleSelect(c)}
          >
            <h3 className="font-semibold text-black">{c.name}</h3>
            <p className="text-gray-600 text-sm text-black">{c.description}</p>
            <span className="text-xs bg-blue-100 text-primary px-2 py-1 rounded mt-2 inline-block text-black">
              Stream: {c.stream}
            </span>
          </div>
        ))}
      </div>

      {/* Course details */}
      {selected && (
        <div className="mt-8">
          <h3 className="text-xl font-bold text-black">{selected.name}</h3>
          <p className="text-gray-700 text-black">{selected.description}</p>

          <h4 className="mt-4 font-semibold text-black">Career Pathways:</h4>
          <ul className="list-disc ml-6 mt-2 space-y-1 text-black">
            {selected.careers.map((career, i) => (
              <li key={i}>
                <span className="font-semibold">{career.title}</span> (
                {career.type}) – {career.details}
              </li>
            ))}
          </ul>

          {/* Graph visualization */}
          <div className="mt-6 text-black">
            <h4 className="font-semibold text-black">Career Path Graph</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={selected.careers.map((c) => ({
                  title: c.title,
                  value: 1, // just to plot each career as a bar
                }))}
              >
                <XAxis dataKey="title" hide />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2 text-black">
              {selected.careers.map((c, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-1 bg-blue-100 text-primary rounded text-black"
                >
                  {c.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
