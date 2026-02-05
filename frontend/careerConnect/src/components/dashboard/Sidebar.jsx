import { Menu } from "lucide-react";
import { useState } from "react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const [open, setOpen] = useState(false);

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "profile", label: "Profile" },
    { key: "quiz", label: "Aptitude Quiz" },
    { key: "courses", label: "Courses & Careers" },
    { key: "colleges", label: "Colleges" },
    { key: "resources", label: "Study Resources" },
    { key: "timeline", label: "Timeline" },
    { key: "chatguru", label: "ChatGuru" },

  ];

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden p-3 bg-primary text-white"
      >
        <Menu size={20} />
      </button>

      <div
        className={`${
          open ? "block" : "hidden"
        } md:block w-64 bg-gradient text-white p-4 flex flex-col`}
      >
        <h2 className="text-xl font-bold mb-6 text-black">Student Panel</h2>
        <nav className="flex flex-col gap-3 text-black">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setOpen(false);
              }}
              className={`text-left px-3 text-black py-2 rounded ${
                activeTab === tab.key
                  ? "bg-white text-primary font-semibold"
                  : "hover:bg-blue-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
