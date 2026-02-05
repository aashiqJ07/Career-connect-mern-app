import ChatGuru from "../components/dashboard/ChatGuru";

export default function ChatGuruPage() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">
        🤖 ChatGuru - Your Career Guru
      </h1>
      <ChatGuru />
    </div>
  );
}
