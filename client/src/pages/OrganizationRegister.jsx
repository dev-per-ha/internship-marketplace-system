import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FormBox } from "../components/FormBox";

export default function OrganizationRegister() {
  const navigate = useNavigate();
  const [form,setForm] = useState({});
  const [file,setFile] = useState(null);
  const [message,setMessage] = useState("");

  const submit = async () => {
    try {
      const data = new FormData();
      Object.keys(form).forEach(k => data.append(k,form[k]));

      data.append("role","organization");
      data.append("document",file);   // ✅ important

      await axios.post("http://localhost:5000/api/auth/register", data);

      setMessage("Pending approval by admin...");
      setForm({});
      setFile(null);

      // ✅ redirect to login
      setTimeout(()=> navigate("/login"), 1500);

    } catch(err){
      alert(err.response?.data?.error || "Registration error");
    }
  };

  return (
    <FormBox title="Organization Registration" message={message}>
      <input className="input" placeholder="Name"
        value={form.name||""}
        onChange={e=>setForm({...form,name:e.target.value})} />

      <input className="input" placeholder="Email"
        value={form.email||""}
        onChange={e=>setForm({...form,email:e.target.value})} />

      <input className="input" type="password" placeholder="Password"
        value={form.password||""}
        onChange={e=>setForm({...form,password:e.target.value})} />

      <select className="input"
        onChange={e=>setForm({...form,region:e.target.value})}>
        <option>Select Region</option>
        <option>Addis Ababa</option>
        <option>Oromia</option>
        <option>Amhara</option>
      </select>

      <input type="file" onChange={e=>setFile(e.target.files[0])}/>

      <button className="btn" onClick={submit}>Register</button>
    </FormBox>
  );
}
