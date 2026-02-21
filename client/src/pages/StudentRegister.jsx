import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function StudentRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const submit = async () => {
    try {
      const data = new FormData();
      Object.keys(form).forEach(k => data.append(k, form[k]));
      data.append("role","student");
      data.append("document", file);

      await axios.post("http://localhost:5000/api/auth/register", data);

      setMsg("Pending approval...");
      setTimeout(()=>navigate("/login"),1500);
    } catch(e){
      setMsg(e.response?.data?.error || "Error");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-3">Student Register</h2>
      <p className="text-blue-600">{msg}</p>

      <input className="input" placeholder="Name"
        onChange={e=>setForm({...form,name:e.target.value})}/>
      <input className="input" placeholder="Email"
        onChange={e=>setForm({...form,email:e.target.value})}/>
      <input className="input" type="password" placeholder="Password"
        onChange={e=>setForm({...form,password:e.target.value})}/>
      <input type="file" onChange={e=>setFile(e.target.files[0])}/>

      <button className="btn" onClick={submit}>Register</button>

      <p>Already registered? <Link to="/login">Login</Link></p>
    </div>
  );
}
