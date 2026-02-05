import { useState, useEffect } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Profile from "../components/dashboard/Profile";
import Quiz from "../components/dashboard/Quiz";
import Courses from "../components/dashboard/Courses";
import Colleges from "../components/dashboard/Colleges";
import Resources from "../components/dashboard/Resources";
import Timeline from "../components/dashboard/Timeline";
import Navbar from "../components/dashboard/Navbar";
import axios from "axios";
import ChatGuruPage from "./ChatGuruPage";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/user/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [token]);

  const renderTab = () => {
    switch (activeTab) {
      case "profile":
        return <Profile />;
      case "quiz":
        return <Quiz />;
      case "courses":
        return <Courses />;
      case "colleges":
        return <Colleges />;
      case "resources":
        return <Resources />;
      case "timeline":
        return <Timeline />;
      case "chatguru":
        return <ChatGuruPage />;
      case "overview":
      default:
        return <Overview user={user} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-black">
      <Navbar user={user} />
      <div className="flex flex-grow text-black">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-grow p-6 bg-gray-50 text-black">{renderTab()}</div>
      </div>
    </div>
  );
}

function Overview({ user }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-black">Dashboard Overview</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-black">
        <OverviewCard title="Recommended Stream" value={user?.recommendedStream || "Take Quiz"} />
        <OverviewCard title="Nearby Colleges" value="5+" />
        <OverviewCard title="Upcoming Events" value="3" />
        <OverviewCard title="Resources Available" value="12+" />
      </div>
    </div>
  );
}

function OverviewCard({ title, value }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow flex flex-col items-center justify-center ">
      <p className="text-gray-600 text-sm text-black">{title}</p>
      <p className="text-xl font-bold text-primary text-black">{value}</p>
    </div>
  );
}
