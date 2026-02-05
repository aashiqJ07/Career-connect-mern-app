import Quiz from "../../components/dashboard/Quiz";
import Courses from "../../components/dashboard/Courses";
import Timeline from "../../components/dashboard/Timeline";
import Resources from "../../components/dashboard/Resources";
import ChatGuru from "../../components/dashboard/ChatGuru";

export default function StudentDashboard() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">
        🎓 Student Dashboard
      </h1>

      {/* Aptitude Quiz */}
      <section className="mb-6">
        <Quiz />
      </section>

      {/* Courses & Career Mapping */}
      <section className="mb-6">
        <Courses />
      </section>

      {/* Timeline Tracker */}
      <section className="mb-6">
        <Timeline />
      </section>

      {/* Study Resources */}
      <section className="mb-6">
        <Resources />
      </section>

      {/* ChatGuru - AI Chatbot */}
      <section className="mb-6">
        <ChatGuru />
      </section>
    </div>
  );
}
