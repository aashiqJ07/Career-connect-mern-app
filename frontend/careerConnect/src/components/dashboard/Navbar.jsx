import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ user }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="w-full flex items-center justify-between bg-gradient text-white px-6 py-3 shadow-md text-black">
      <h1 className="text-xl font-bold text-black">CareerConnect</h1>
      <div className="flex items-center gap-4 text-black">
        <span className="hidden md:inline text-black">Hello, {user?.name}</span>
        <img
          src={
            user?.profilePic
              ? `http://localhost:5000${user.profilePic}`
              : "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_1280.png"
          }
          alt="Profile"
          className="w-10 h-10 rounded-full border text-black"
        />
        <button
          onClick={logout}
          className="flex items-center gap-1 bg-red-500 px-3 py-1 rounded"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
}
