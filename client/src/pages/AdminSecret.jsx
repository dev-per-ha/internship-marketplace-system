import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminSecret() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper functions to check file type
  const isImage = (file) => /\.(jpg|jpeg|png|gif)$/i.test(file);
  const isDocument = (file) => /\.(pdf|doc|docx)$/i.test(file);

  // Fetch pending users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/secret-admin-portal-2026"
      );
      setUsers(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/approve/${id}`);
      fetchUsers(); // refresh table
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/reject/${id}`);
      fetchUsers(); // refresh table
    } catch (err) {
      console.error(err);
    }
  };

  if (loading)
    return <p className="p-6 text-center text-lg">Loading pending users...</p>;

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center">Pending Users</h1>

      {users.length === 0 ? (
        <p className="text-center text-gray-600">No pending users</p>
      ) : (
        <table className="min-w-full bg-white shadow rounded overflow-hidden">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4">Email</th>
              <th className="py-2 px-4">Role</th>
              <th className="py-2 px-4">Region</th>
              <th className="py-2 px-4">Document</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const filePath = u.idImage || u.licencePdf;

              return (
                <tr key={u._id} className="border-b">
                  <td className="py-2 px-4">{u.name}</td>
                  <td className="py-2 px-4">{u.email}</td>
                  <td className="py-2 px-4">{u.role}</td>
                  <td className="py-2 px-4">{u.region || "-"}</td>
                  <td className="py-2 px-4">
                    {filePath ? (
                      isImage(filePath) ? (
                        <img
                          src={`http://localhost:5000/${filePath}`}
                          alt="Uploaded File"
                          className="w-24 h-24 object-cover rounded"
                        />
                      ) : isDocument(filePath) ? (
                        <a
                          href={`http://localhost:5000/${filePath}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                        >
                          Read Now
                        </a>
                      ) : (
                        "Unsupported file"
                      )
                    ) : (
                      "No document"
                    )}
                  </td>
                  <td className="py-2 px-4">{u.status}</td>
                  <td className="py-2 px-4 space-x-2">
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                      onClick={() => handleApprove(u._id)}
                    >
                      Approve
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      onClick={() => handleReject(u._id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
