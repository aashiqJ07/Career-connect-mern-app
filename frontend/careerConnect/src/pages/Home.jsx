import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient text-white text-centemin-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-white to-blue-300r px-4">
      <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 via-lime-400 to-yellow-400 bg-clip-text text-transparent drop-shadow-md padding-30">Welcome to CareerConnect </h1>
      <p className="text-lg mb-6 max-w-xl  bg-gradient-to-r from-gray-900 via-slate-700 to-gray-500 bg-clip-text text-transparent font-[Dancing_Script]">
        Your one-stop personalized career & education advisor. Explore courses,
        colleges, and careers based on your aptitude and interests.
      </p>
      <div className="flex gap-4">
        <Link to="/login" className="px-6 py-2 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white font-semibold shadow-lg hover:opacity-90 transition-all duration-300">
          Login
        </Link>
        <Link to="/register" className="px-6 py-2 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white font-semibold shadow-lg hover:opacity-90 transition-all duration-300">
          Register
        </Link>
      </div>
    </div>
  );
}
