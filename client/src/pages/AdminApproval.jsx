import axios from "axios";
import { useEffect, useState } from "react";

export default function AdminApproval() {
  const [users,setUsers] = useState([]);

  const load = async ()=>{
    const res = await axios.get(
      "http://localhost:5000/api/admin/secret-admin-portal-2026"
    );
    setUsers(res.data);
  };

  const approve = async id=>{
    await axios.put(
      "http://localhost:5000/api/admin/approve/"+id
    );
    load();
  };

  const reject = async id=>{
    await axios.put(
      "http://localhost:5000/api/admin/reject/"+id
    );
    load();
  };

  useEffect(()=>{ load(); },[]);

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Admin Approval Panel
      </h2>

      {users.map(u=>(
        <div key={u._id}
          className="bg-white shadow p-4 rounded mb-3 flex justify-between">
          <span>
            {u.name} | {u.email} | {u.role}
          </span>

          <div className="space-x-2">
            <button
              className="bg-green-500 text-white px-3 py-1 rounded"
              onClick={()=>approve(u._id)}
            >
              Approve
            </button>

            <button
              className="bg-red-500 text-white px-3 py-1 rounded"
              onClick={()=>reject(u._id)}
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
