import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import {
  Users,
  School,
  BookOpen,
  Calendar,
  FileText,
  BarChart,
  LogOut,
} from "lucide-react";

import UserManagement from "../../components/admin/UserManagement";
import CollegeManagement from "../../components/admin/CollegeManagement";
import CourseManagement from "../../components/admin/CourseManagement";
import TimelineManagement from "../../components/admin/TimelineManagement";
import ResourceManagement from "../../components/admin/ResourceManagement";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState("analytics");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const renderTab = () => {
    switch (activeTab) {
      case "users":
        return <UserManagement />;
      case "colleges":
        return <CollegeManagement />;
      case "courses":
        return <CourseManagement />;
      case "timeline":
        return <TimelineManagement />;
      case "resources":
        return <ResourceManagement />;
      default:
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-black">Platform Analytics</h2>
            {!stats ? (
              <p>Loading analytics...</p>
            ) : (
              <div className="grid md:grid-cols-3 gap-6 text-black">
                <StatCard icon={<Users />} label="Total Users" value={stats.users.total} />
                <StatCard icon={<Users />} label="Students" value={stats.users.students} />
                <StatCard icon={<Users />} label="Admins" value={stats.users.admins} />
                <StatCard icon={<School />} label="Colleges" value={stats.colleges} />
                <StatCard icon={<BookOpen />} label="Courses" value={stats.courses} />
                <StatCard icon={<FileText />} label="Resources" value={stats.resources} />
                <StatCard icon={<Calendar />} label="Upcoming Events" value={stats.events.upcoming} />
                <StatCard icon={<BarChart />} label="Quiz Participants" value={stats.quiz.participants} />
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen text-black">
      {/* Sidebar */}
      <div className="w-64 bg-gradient text-white p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-6 text-black">Admin Panel</h2>
          <p className="mb-4">
            Hello, <span className="font-semibold text-black">{user?.name}</span>
          </p>
          <nav className="flex flex-col gap-3 text-black">
            <SidebarButton label="Analytics" tab="analytics" activeTab={activeTab} setActiveTab={setActiveTab} />
            <SidebarButton label="User Management" tab="users" activeTab={activeTab} setActiveTab={setActiveTab} />
            <SidebarButton label="College Management" tab="colleges" activeTab={activeTab} setActiveTab={setActiveTab} />
            <SidebarButton label="Course Management" tab="courses" activeTab={activeTab} setActiveTab={setActiveTab} />
            <SidebarButton label="Timeline Management" tab="timeline" activeTab={activeTab} setActiveTab={setActiveTab} />
            <SidebarButton label="Resource Management" tab="resources" activeTab={activeTab} setActiveTab={setActiveTab} />
          </nav>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-3 py-2 bg-red-500 text-white rounded mt-6 text-black"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>

      {/* Content */}
      <div className="flex-grow p-6 text-black">{renderTab()}</div>
    </div>
  );
}

function SidebarButton({ label, tab, activeTab, setActiveTab }) {
  return (
    <button
      onClick={() => setActiveTab(tab)}
      className={`text-left px-3 text-black py-2 rounded ${
        activeTab === tab
          ? "bg-white text-primary font-semibold"
          : "hover:bg-blue-700"
      }`}
    >
      {label}
    </button>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="p-4 border rounded shadow bg-white flex items-center gap-4 text-black">
      <div className="text-primary text-black">{icon}</div>
      <div>
        <p className="text-lg font-semibold text-black">{value}</p>
        <p className="text-gray-600 text-black">{label}</p>
      </div>
    </div>
  );
}
