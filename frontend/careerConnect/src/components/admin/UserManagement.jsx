import { useEffect, useState } from "react";
import axios from "axios";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, [token]);

  const promoteToAdmin = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/make-admin/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.map(u => u._id === id ? { ...u, role: "admin" } : u));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-black">User Management</h2>
      <table className="w-full border-collapse border text-black">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left text-black">Name</th>
            <th className="border p-2 text-left text-black">Email</th>
            <th className="border p-2 text-left text-black">Role</th>
            <th className="border p-2 text-black">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td className="border p-2 text-black">{u.name}</td>
              <td className="border p-2 text-black">{u.email}</td>
              <td className="border p-2 text-black">{u.role}</td>
              <td className="border p-2 text-center text-black">
                {u.role === "user" && (
                  <button
                    onClick={() => promoteToAdmin(u._id)}
                    className="px-3 py-1 bg-primary text-white rounded text-black"
                  >
                    Make Admin
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
