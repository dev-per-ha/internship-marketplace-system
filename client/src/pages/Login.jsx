import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      // Save login flag
      localStorage.setItem("logged", true);

      // Redirect by role
      if(res.data.role === "student") nav("/dashboard-student");
      else if(res.data.role === "organization") nav("/dashboard-org");
      else if(res.data.role === "university") nav("/dashboard-university");

    } catch (e) {
      setErr(e.response?.data?.error || "Login failed");
    }
  };

  return (
    <form onSubmit={login} className="max-w-md mx-auto mt-16 p-6 bg-white shadow rounded">

      <h2 className="text-2xl font-bold mb-4 text-center">
        Login to Internship Marketplace
      </h2>

      {err && <p className="text-red-500 mb-3 text-center">{err}</p>}

      <input
        type="email"
        placeholder="Email"
        required
        value={email}
        onChange={e=>setEmail(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />

      <input
        type="password"
        placeholder="Password"
        required
        value={password}
        onChange={e=>setPassword(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />

      <button
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Login
      </button>

      {/* ✅ ONE SIMPLE LINK */}
      <p className="text-center mt-4 text-sm">
        Don’t have an account?
        <Link to="/" className="text-blue-600 ml-2 font-semibold">
          Register here
        </Link>
      </p>

    </form>
  );
}
